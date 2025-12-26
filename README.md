# 字幕烧录工具

一个 Node.js CLI 工具，用于从 MP4 视频中提取字幕并烧录到视频画面中，支持自定义字体大小。

## 功能特性

- 🎬 从 MP4 视频中提取内嵌字幕
- 🔥 将字幕直接烧录到视频画面中
- 🎨 支持自定义字体大小（默认：14px）
- 📁 自动生成输出文件名
- 🧹 自动清理临时文件
- 🎯 完美适配小红书、抖音等社交平台
- 🇨🇳 全中文界面，用户友好

## 安装

### 全局安装
```bash
npm install -g @t-agent/subtitle-burner
```

### 本地安装
```bash
npm install @t-agent/subtitle-burner
```

## 环境要求

- [FFmpeg](https://ffmpeg.org/) 必须安装并可在 PATH 中访问
- Node.js 14.0.0 或更高版本

### 安装 FFmpeg

**macOS：**
```bash
brew install ffmpeg
```

**Ubuntu/Debian：**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows：**
从 [FFmpeg 官网](https://ffmpeg.org/download.html) 下载并添加到 PATH。

## 使用方法

### 基本使用
```bash
subtitle-burner video.mp4
```

### 自定义字体大小
```bash
subtitle-burner video.mp4 -f 16
```

### 自定义输出文件
```bash
subtitle-burner video.mp4 -o output-video.mp4
```

### 保留临时文件
```bash
subtitle-burner video.mp4 --keep-temp
```

### 自定义临时目录
```bash
subtitle-burner video.mp4 --temp-dir ./my-temp
```

## 命令行选项

| 选项 | 描述 | 默认值 |
|------|------|--------|
| `<input>` | 输入 MP4 文件路径 | 必需 |
| `-o, --output <file>` | 输出 MP4 文件路径 | 自动生成 |
| `-f, --fontsize <size>` | 字幕字体大小 | `14` |
| `--temp-dir <dir>` | 字幕提取临时目录 | `./temp` |
| `--keep-temp` | 保留临时字幕文件 | `false` |
| `-h, --help` | 显示帮助 | |
| `-V, --version` | 显示版本号 | |

## 输出文件命名

如果未指定输出文件，工具会自动生成名称：

- 输入：`video.mp4`
- 输出：`video-burned-fs14.mp4`（14px 字体）

## 使用示例

### 使用默认设置处理视频（14px 字体）
```bash
subtitle-burner "我的视频.mp4"
```

### 使用更大字体（18px）
```bash
subtitle-burner "我的视频.mp4" -f 18
```

### 自定义输出路径
```bash
subtitle-burner "我的视频.mp4" -o "最终视频.mp4"
```

### 处理社交媒体视频（较小字体）
```bash
subtitle-burner "我的视频.mp4" -f 12 -o "社交媒体视频.mp4"
```

## 字体大小建议

- **12px**：适合社交平台，字幕较小不遮挡画面
- **14px**：默认设置，平衡选择
- **16px**：适合手机观看，更清晰
- **18px**：较大字体，提升可读性
- **20px**：很大字体，无障碍使用

## 错误处理

工具会检查以下项目：
- FFmpeg 是否可用
- 输入文件是否存在
- 视频是否包含有效字幕流
- 输出目录是否有写入权限

## 常见问题

### Q: 为什么小红书上看不到字幕？
A: 小红书不支持嵌入式字幕轨道，需要将字幕烧录到画面中。本工具正是为此设计。

### Q: 支持哪些视频格式？
A: 主要支持 MP4 格式，确保视频包含内嵌字幕。

### Q: 字幕显示位置可以调整吗？
A: 目前字幕位置固定在底部，后续版本会支持位置调整。

### Q: 处理大文件会很慢吗？
A: 处理速度取决于视频长度和电脑性能，一般几分钟到十几分钟。

## 编程接口

```javascript
const { extractSubtitles, burnSubtitles } = require('@t-agent/subtitle-burner');

async function processVideo() {
  try {
    // 提取字幕
    const subtitleFile = await extractSubtitles('input.mp4', './temp');
    
    // 烧录字幕（自定义字体大小）
    const outputFile = await burnSubtitles('input.mp4', subtitleFile, 'output.mp4', 16);
    
    console.log('处理完成：', outputFile);
  } catch (error) {
    console.error('错误：', error.message);
  }
}

processVideo();
```

## 许可证

MIT 许可证 - 详见 LICENSE 文件。

## 贡献

欢迎贡献代码！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/超棒功能`)
3. 提交更改 (`git commit -m '添加超棒功能'`)
4. 推送到分支 (`git push origin feature/超棒功能`)
5. 创建 Pull Request

## 支持

如果遇到问题：
1. 确保 FFmpeg 正确安装
2. 检查输入视频是否包含字幕
3. 验证输出目录是否有写入权限

在 GitHub 上创建 issue 来报告错误或请求新功能。

## 更新日志

### v1.0.0
- 🎉 首次发布
- ✨ 支持从 MP4 提取并烧录字幕
- 🎨 支持自定义字体大小
- 🇨🇳 全中文界面
- 🧹 自动清理临时文件

---

**让字幕处理变得简单高效！** 🚀
