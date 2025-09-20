# Universal Image Batch Converter

Intelligently scan and batch convert images to WebP format, supporting multiple input formats. Perfect for any bulk image processing needs.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Basic Usage
```bash
# Convert with default configuration
npm run convert

# Or run directly
node convert.js
```

### 3. Advanced Usage
```bash
# Custom input/output directories
node convert.js -i "C:\Images" -o "C:\WebP"

# Set compression quality
node convert.js -q 90

# Overwrite existing files
npm run convert-overwrite

# Preserve original dimensions
npm run convert-preserve

# Maintain subfolder structure
npm run convert-subfolders
```

## 📁 Default Configuration

The script is pre-configured for your tarot card project:

```javascript
Input Directory: D:\Tarot_Cards\Cards-png
Output Directory: D:\Tarot_Cards\Cards-webp
Compression Quality: 85%
Max Dimensions: 800x1200px
Supported Formats: PNG, JPG, JPEG, BMP, TIFF, GIF
```

## 🎯 Key Features

### ✨ Smart Scanning
- **Auto Detection**: Automatically identifies all supported image formats in directory
- **Recursive Scanning**: Optional processing of subfolders
- **Filename Cleanup**: Automatically optimizes filenames (removes special characters, SEO-friendly)

### 🔧 Advanced Features
- **Skip Duplicates**: Automatically skips already converted files
- **Real-time Progress**: Shows conversion progress and file information
- **Detailed Reports**: Generates comprehensive conversion report JSON files
- **Storage Statistics**: Real-time file size comparison display

### 📊 Smart Output
```
[12/78] Processing: 05-TheHierophant.png
✅ 05-TheHierophant.png → 05-thehierophant.webp
   2.8 MB → 847 KB (69.7% saved)
```

## 🛠️ Command Line Options

```bash
node convert.js [options]

Options:
  -i, --input <path>     Input directory path
  -o, --output <path>    Output directory path
  -q, --quality <value>  Compression quality (0-100)
  --overwrite           Overwrite existing files
  --preserve-size       Maintain original dimensions
  --subfolders          Preserve subfolder structure
  -h, --help            Show help information
```

## 📈 Usage Examples

### Basic Conversion
```bash
# Convert your tarot cards
npm run convert
```

### High Quality Conversion
```bash
# 95% quality for important images
node convert.js -q 95
```

### Bulk Website Images
```bash
# Process website images, maintain directory structure
node convert.js -i "C:\Website\Images" -o "C:\Website\WebP" --subfolders
```

### Overwrite Update
```bash
# Re-convert all files
node convert.js --overwrite
```

## 📊 Conversion Reports

Detailed reports are generated after each conversion:

```json
{
  "timestamp": "2025-07-30T10:30:00.000Z",
  "summary": {
    "totalFiles": 78,
    "successful": 76,
    "skipped": 0,
    "failed": 2
  },
  "results": [...]
}
```

## 🎨 Tarot Card Optimization

### Your File Naming
The script automatically handles your naming format:
- `00-TheFool.png` → `00-thefool.webp`
- `01-TheMagician.png` → `01-themagician.webp`
- `Cups01.png` → `cups01.webp`
- `Pentacles05.png` → `pentacles05.webp`

### Optimization Results
- **File Size**: Typically 60-80% reduction
- **Loading Speed**: WebP format loads faster on web pages
- **Browser Support**: Perfect support in modern browsers
- **SEO Friendly**: Cleaned filenames better for search engines

## 🔧 Configuration Adjustment

Modify configuration in `convert.js`:

```javascript
const config = {
  inputDir: 'D:\\Tarot_Cards\\Cards-png',
  outputDir: 'D:\\Tarot_Cards\\Cards-webp',
  quality: 85,                    // Adjust compression quality
  maxWidth: 800,                  // Maximum width
  maxHeight: 1200,                // Maximum height
  preserveOriginalSize: false,    // Maintain original dimensions
  overwriteExisting: false,       // Overwrite existing files
  createSubfolders: false         // Preserve subfolder structure
};
```

## 📱 Utility Commands

```bash
# Check input directory files
npm run check-input

# Check output directory files
npm run check-output

# Reinstall dependencies
npm run install-deps
```

## 🌟 Use Cases

### Tarot Card Website
- Batch optimize 78 tarot card images
- Reduce CDN bandwidth consumption
- Improve website loading speed

### General Purpose
- E-commerce product image batch optimization
- Website image library organization
- Mobile app resource optimization
- Social media image processing

## 🚀 Performance Optimization

### Concurrent Processing
The script uses sequential processing to avoid system overload while providing:
- Memory-friendly streaming processing
- Smart error recovery
- Real-time progress feedback

### File Management
- Automatically creates output directories
- Keeps original files unchanged
- Intelligently skips duplicate files

## 💡 Tips

1. **First Run**: Recommended to test with small batches first
2. **Quality Selection**: 85% suitable for most scenarios, 95% for high-quality needs
3. **Batch Processing**: For large volumes, consider processing in batches
4. **Backup Originals**: Recommended to backup original PNG files before conversion

---------------------------------------------------------------------------------------------


# 通用图片批量转换工具

智能扫描并批量转换图片为WebP格式，支持多种输入格式，完美适用于塔罗牌等任何图片批量处理需求。

## 🚀 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 基本使用
```bash
# 使用默认配置转换
npm run convert

# 或直接运行
node convert.js
```

### 3. 高级用法
```bash
# 自定义输入输出目录
node convert.js -i "C:\Images" -o "C:\WebP"

# 设置压缩质量
node convert.js -q 90

# 覆盖已存在文件
npm run convert-overwrite

# 保持原始尺寸
npm run convert-preserve

# 保持子文件夹结构
npm run convert-subfolders
```

## 📁 默认配置

脚本已针对你的塔罗牌项目进行配置：

```javascript
输入目录: D:\Tarot_Cards\Cards-png
输出目录: D:\Tarot_Cards\Cards-webp
压缩质量: 85%
最大尺寸: 800x1200px
支持格式: PNG, JPG, JPEG, BMP, TIFF, GIF
```

## 🎯 功能特色

### ✨ 智能扫描
- **自动识别**: 扫描目录中所有支持的图片格式
- **递归扫描**: 可选择处理子文件夹
- **文件名清理**: 自动优化文件名（移除特殊字符，SEO友好）

### 🔧 高级功能
- **跳过重复**: 自动跳过已转换的文件
- **实时进度**: 显示转换进度和文件信息
- **详细报告**: 生成完整的转换报告JSON文件
- **空间统计**: 实时显示文件大小对比

### 📊 智能输出
```
[12/78] 处理: 05-TheHierophant.png
✅ 05-TheHierophant.png → 05-thehierophant.webp
   2.8 MB → 847 KB (节省 69.7%)
```

## 🛠️ 命令行选项

```bash
node convert.js [选项]

选项:
  -i, --input <路径>     输入目录路径
  -o, --output <路径>    输出目录路径  
  -q, --quality <数值>   压缩质量 (0-100)
  --overwrite           覆盖已存在的文件
  --preserve-size       保持原始尺寸
  --subfolders          保持子文件夹结构
  -h, --help            显示帮助信息
```

## 📈 使用示例

### 基础转换
```bash
# 转换你的塔罗牌
npm run convert
```

### 高质量转换
```bash
# 95%质量，适合重要图片
node convert.js -q 95
```

### 批量网站图片
```bash
# 处理网站图片，保持目录结构
node convert.js -i "C:\Website\Images" -o "C:\Website\WebP" --subfolders
```

### 覆盖更新
```bash
# 重新转换所有文件
node convert.js --overwrite
```

## 📊 转换报告

每次转换完成后会生成详细报告：

```json
{
  "timestamp": "2025-07-30T10:30:00.000Z",
  "summary": {
    "totalFiles": 78,
    "successful": 76,
    "skipped": 0,
    "failed": 2
  },
  "results": [...]
}
```

## 🎨 塔罗牌优化

### 你的文件命名
脚本会自动处理你的命名格式：
- `00-TheFool.png` → `00-thefool.webp`
- `01-TheMagician.png` → `01-themagician.webp`
- `Cups01.png` → `cups01.webp`
- `Pentacles05.png` → `pentacles05.webp`

### 优化效果
- **文件大小**: 通常减少60-80%
- **加载速度**: WebP格式网页加载更快
- **浏览器支持**: 现代浏览器完美支持
- **SEO友好**: 清理后的文件名更适合搜索引擎

## 🔧 配置调整

在 `convert.js` 中可修改配置：

```javascript
const config = {
  inputDir: 'D:\\Tarot_Cards\\Cards-png',
  outputDir: 'D:\\Tarot_Cards\\Cards-webp',
  quality: 85,                    // 调整压缩质量
  maxWidth: 800,                  // 最大宽度
  maxHeight: 1200,                // 最大高度
  preserveOriginalSize: false,    // 保持原始尺寸
  overwriteExisting: false,       // 覆盖已存在文件
  createSubfolders: false         // 保持子文件夹结构
};
```

## 📱 实用命令

```bash
# 查看输入目录文件
npm run check-input

# 查看输出目录文件  
npm run check-output

# 重新安装依赖
npm run install-deps
```

## 🌟 适用场景

### 塔罗牌网站
- 批量优化78张塔罗牌图片
- 减少CDN带宽消耗
- 提升网站加载速度

### 通用用途
- 电商产品图片批量优化
- 网站图片库整理
- 移动应用资源优化
- 社交媒体图片处理

## 🚀 性能优化

### 并发处理
脚本使用顺序处理避免系统过载，同时：
- 内存友好的流式处理
- 智能错误恢复
- 进度实时反馈

### 文件管理
- 自动创建输出目录
- 保持原始文件不变
- 智能跳过重复文件

## 💡 贴士

1. **首次运行**: 建议先用小批量测试
2. **质量选择**: 85%适合大多数场景，95%适合高质量需求
3. **批量处理**: 大量文件时建议分批处理
4. **备份原文件**: 转换前建议备份原始PNG文件

这个工具不仅完美适合你的塔罗牌项目，还能处理任何其他图片批量转换需求！