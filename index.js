#!/usr/bin/env node

const ffmpeg = require('fluent-ffmpeg');
const { Command } = require('commander');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const fs = require('fs');

const program = new Command();

// Check if no arguments provided
if (process.argv.length <= 2) {
  console.log(chalk.blue.bold('🎬 字幕烧录工具'));
  console.log(chalk.blue('从 MP4 视频中提取字幕并烧录到画面中\n'));
  console.log(chalk.yellow('⚠️  请提供视频文件路径'));
  console.log(chalk.cyan('\n使用方法：'));
  console.log(chalk.white('  subtitle-burner <视频文件>'));
  console.log(chalk.cyan('\n示例：'));
  console.log(chalk.white('  subtitle-burner video.mp4'));
  console.log(chalk.cyan('\n选项：'));
  console.log(chalk.white('  -o, --output <file>    输出 MP4 文件路径（可选）'));
  console.log(chalk.white('  -f, --fontsize <size>  字体大小（默认：14）'));
  console.log(chalk.white('  -h, --help             显示帮助'));
  process.exit(0);
}

program
  .name('subtitle-burner')
  .description('从 MP4 视频中提取字幕并烧录到画面中，支持自定义字体大小')
  .version('1.0.0')
  .argument('<input>', '输入 MP4 文件路径')
  .option('-o, --output <file>', '输出 MP4 文件路径（自动生成）')
  .option('-f, --fontsize <size>', '字幕字体大小', '14')
  .option('--temp-dir <dir>', '字幕提取临时目录', './temp')
  .option('--keep-temp', '保留临时字幕文件', false)
  .parse();

const options = program.opts();
const inputFile = program.args[0];

async function checkFFmpeg() {
  return new Promise((resolve, reject) => {
    ffmpeg.getAvailableFormats((err, formats) => {
      if (err) {
        reject(new Error('FFmpeg 未安装或不在 PATH 中'));
      } else {
        resolve(true);
      }
    });
  });
}

async function extractSubtitles(inputFile, tempDir) {
  return new Promise((resolve, reject) => {
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const subtitleFile = path.join(tempDir, 'subtitles.srt');
    
    const spinner = ora('正在提取字幕...').start();
    
    ffmpeg(inputFile)
      .outputOptions('-map 0:s:0')
      .output(subtitleFile)
      .on('end', () => {
        spinner.succeed('字幕提取成功');
        resolve(subtitleFile);
      })
      .on('error', (err) => {
        spinner.fail('字幕提取失败');
        reject(err);
      })
      .run();
  });
}

async function burnSubtitles(inputFile, subtitleFile, outputFile, fontSize) {
  return new Promise((resolve, reject) => {
    const spinner = ora('正在烧录字幕到视频...').start();
    
    const filterOptions = `subtitles='${subtitleFile}':force_style='Fontsize=${fontSize},PrimaryColour=&Hffffff,OutlineColour=&H000000,Outline=2,Shadow=0'`;
    
    ffmpeg(inputFile)
      .videoFilters(filterOptions)
      .audioCodec('copy')
      .output(outputFile)
      .on('end', () => {
        spinner.succeed('字幕烧录成功');
        resolve(outputFile);
      })
      .on('error', (err) => {
        spinner.fail('字幕烧录失败');
        reject(err);
      })
      .run();
  });
}

function generateOutputPath(inputFile, fontSize) {
  const dir = path.dirname(inputFile);
  const name = path.basename(inputFile, path.extname(inputFile));
  const ext = path.extname(inputFile);
  return path.join(dir, `${name}-burned-fs${fontSize}${ext}`);
}

async function cleanup(tempDir) {
  try {
    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  } catch (err) {
    console.warn(chalk.yellow('警告：无法清理临时文件'));
  }
}

async function main() {
  try {
    console.log(chalk.blue.bold('🎬 字幕烧录工具'));
    console.log(chalk.blue('从 MP4 视频中提取字幕并烧录到画面中\n'));

    // Check if FFmpeg is available
    await checkFFmpeg();

    // Validate input file
    if (!fs.existsSync(inputFile)) {
      console.error(chalk.red(`❌ 找不到输入文件：${inputFile}`));
      process.exit(1);
    }

    // Generate output path if not provided
    const outputFile = options.output || generateOutputPath(inputFile, options.fontsize);
    
    console.log(chalk.cyan(`📁 输入文件：${inputFile}`));
    console.log(chalk.cyan(`📁 输出文件：${outputFile}`));
    console.log(chalk.cyan(`🔤 字体大小：${options.fontsize}px\n`));

    // Extract subtitles
    const subtitleFile = await extractSubtitles(inputFile, options.tempDir);

    // Burn subtitles
    await burnSubtitles(inputFile, subtitleFile, outputFile, options.fontsize);

    // Cleanup temp files unless requested to keep
    if (!options.keepTemp) {
      await cleanup(options.tempDir);
    } else {
      console.log(chalk.yellow(`📝 临时文件保留在：${options.tempDir}`));
    }

    console.log(chalk.green.bold('\n✅ 成功！已创建带烧录字幕的视频。'));
    console.log(chalk.green(`📍 输出文件：${outputFile}`));

  } catch (error) {
    console.error(chalk.red(`\n❌ 错误：${error.message}`));
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  extractSubtitles,
  burnSubtitles,
  checkFFmpeg
};
