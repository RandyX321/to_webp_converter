const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// 配置文件
const config = {
  inputDir: 'D:\\image_converter\\image_input',    // PNG文件输入目录 image_input
  outputDir: 'D:\\image_converter\\image_output',  // WebP文件输出目录 image_output
  quality: 85,                               // 压缩质量 (0-100)  compress_quality
  maxWidth: 800,                             // 最大宽度(可选，保持比例)
  maxHeight: 1200,                           // 最大高度(可选，保持比例)
  preserveOriginalSize: false,               // 是否保持原始尺寸 preserve_original_size
  supportedFormats: ['.png', '.jpg', '.jpeg', '.bmp', '.tiff', '.gif'], // 支持的输入格式 supported_formats
  overwriteExisting: false,                  // 是否覆盖已存在的文件 overwrite_existing
  createSubfolders: false                    // 是否保持子文件夹结构 create_subfolders
};

// 文件名清理函数 - 移除特殊字符，适合网络使用 clean_file_name
function cleanFileName(filename) {
  return filename
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, '-')  // 替换特殊字符为连字符
    .replace(/-+/g, '-')           // 合并多个连字符  merge_multiple_hyphens
    .replace(/^-|-$/g, '');        // 移除首尾连字符  remove_leading_and_trailing_hyphens
}

// 递归扫描目录
function scanDirectory(dir, basePath = '') {
  const files = [];
  
  if (!fs.existsSync(dir)) {
    console.log(`❌ 输入目录不存在(input_directory_not_found): ${dir}`); // input_directory_not_found
    return files;
  }

  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stats = fs.statSync(fullPath);
    
    if (stats.isDirectory() && config.createSubfolders) {
      // 递归处理子目录 recursive_processing_of_subdirectories
      const subFiles = scanDirectory(fullPath, path.join(basePath, item));
      files.push(...subFiles);
    } else if (stats.isFile()) {
      const ext = path.extname(item).toLowerCase();
      if (config.supportedFormats.includes(ext)) {
        files.push({
          fullPath: fullPath,
          fileName: item,
          nameWithoutExt: path.parse(item).name,
          extension: ext,
          relativePath: basePath,
          size: stats.size
        });
      }
    }
  }
  
  return files;
}

// 创建输出目录结构 create_output_directory_structure
function ensureOutputDirectory(outputPath) {
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// 转换单个图片 convert_single_image
async function convertImage(inputFile) {
  try {
    // 构建输出路径 build_output_path
    const cleanName = cleanFileName(inputFile.nameWithoutExt);
    const outputFileName = `${cleanName}.webp`;
    
    let outputPath;
    if (config.createSubfolders && inputFile.relativePath) {
      outputPath = path.join(config.outputDir, inputFile.relativePath, outputFileName);
    } else {
      outputPath = path.join(config.outputDir, outputFileName);
    }

    // 检查是否已存在 check_if_already_exists
    if (fs.existsSync(outputPath) && !config.overwriteExisting) {
      console.log(`⏭️  跳过已存在(skip_existing_file): ${inputFile.fileName} → ${outputFileName}`); // skip_existing_file
      return { success: true, skipped: true, inputFile, outputPath };
    }

    // 确保输出目录存在 ensure_output_directory_exists
    ensureOutputDirectory(outputPath);

    // 处理图片 process_image
    let sharpProcessor = sharp(inputFile.fullPath);

    // 获取图片信息
    const metadata = await sharpProcessor.metadata();
    
    // 可选：调整尺寸 optional_resize_image
    if (!config.preserveOriginalSize && (config.maxWidth || config.maxHeight)) {
      sharpProcessor = sharpProcessor.resize(config.maxWidth, config.maxHeight, {
        fit: 'inside',
        withoutEnlargement: true
      });
    }

    // 转换为WebP convert_to_webp
    await sharpProcessor
      .webp({ quality: config.quality })
      .toFile(outputPath);

    // 获取输出文件大小 get_output_file_size
    const outputStats = fs.statSync(outputPath);
    const compressionRatio = ((inputFile.size - outputStats.size) / inputFile.size * 100).toFixed(1);

    console.log(`✅ ${inputFile.fileName} → ${outputFileName}`);
    console.log(`   ${formatBytes(inputFile.size)} → ${formatBytes(outputStats.size)} (节省 ${compressionRatio}%)`);

    return { 
      success: true, 
      skipped: false, 
      inputFile, 
      outputPath,
      originalSize: inputFile.size,
      compressedSize: outputStats.size,
      metadata 
    };

  } catch (error) {
    console.log(`❌ ${inputFile.fileName} 转换失败(conversion_failed): ${error.message}`); // conversion_failed
    return { success: false, error: error.message, inputFile };
  }
}

// 主转换函数
async function convertImages() {
  try {
    console.log('🚀 开始批量转换图片...(start_batch_conversion)'); // start_batch_conversion
    console.log(`输入目录 (input_directory): ${config.inputDir}`); // input_directory
    console.log(`输出目录 (output_directory): ${config.outputDir}`); // output_directory
    console.log(`压缩质量 (compression_quality): ${config.quality}%`); // compression_quality
    console.log(`支持格式 (supported_formats): ${config.supportedFormats.join(', ')}`); // supported_formats
    console.log(`保持子目录 (preserve_subdirectories): ${config.createSubfolders ? '是' : '否'}`); // preserve_subdirectories
    console.log('-------------------');

    // 创建输出目录 create_output_directory
    if (!fs.existsSync(config.outputDir)) {
      fs.mkdirSync(config.outputDir, { recursive: true });
    }

    // 扫描输入目录
    console.log('📁 扫描输入目录...(scan_input_directory)'); // scan_input_directory
    const inputFiles = scanDirectory(config.inputDir);
    
    if (inputFiles.length === 0) {
      console.log('❌ 没有找到任何支持的图片文件(no_supported_images_found)'); // no_supported_images_found
      return;
    }

    console.log(`📊 找到 ${inputFiles.length} 个图片文件(found_images_count): ${inputFiles.length}`); // found_images_count
    console.log('-------------------');

    // 批量转换 batch_conversion
    const results = [];
    let successCount = 0;
    let skippedCount = 0;
    let errorCount = 0;
    
    for (let i = 0; i < inputFiles.length; i++) {
      const inputFile = inputFiles[i];
      console.log(`\n[${i + 1}/${inputFiles.length}] 处理: ${inputFile.fileName}`); // processing_image
      
      const result = await convertImage(inputFile);
      results.push(result);
      
      if (result.success) {
        if (result.skipped) {
          skippedCount++;
        } else {
          successCount++;
        }
      } else {
        errorCount++;
      }

      // 添加小延迟避免系统过载 add_small_delay_to_avoid_system_overload
      if (i < inputFiles.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    }

    // 统计结果
    console.log('\n===================');
    console.log('📊 转换完成统计: (conversion_completed_statistics)'); // conversion_completed_statistics
    console.log(`✅ 成功转换: ${successCount} 个文件 (successfully_converted_files)`); // successfully_converted_files
    console.log(`⏭️  跳过文件: ${skippedCount} 个文件 (skipped_files)`); // skipped_files
    console.log(`❌ 转换失败: ${errorCount} 个文件 (conversion_failed_files)`); // conversion_failed_files

    // 显示失败的文件
    const errors = results.filter(r => !r.success);
    if (errors.length > 0) {
      console.log('\n❌ 失败文件列表: (failed_file_list)'); // failed_file_list
      errors.forEach(error => {
        console.log(`   ${error.inputFile.fileName}: ${error.error}`);
      });
    }

    // 计算空间节省
    const successResults = results.filter(r => r.success && !r.skipped);
    if (successResults.length > 0) {
      const totalOriginalSize = successResults.reduce((sum, r) => sum + r.originalSize, 0);
      const totalCompressedSize = successResults.reduce((sum, r) => sum + r.compressedSize, 0);
      const totalSavings = ((totalOriginalSize - totalCompressedSize) / totalOriginalSize * 100).toFixed(1);
      
      console.log('\n💾 存储空间统计: (storage_space_statistics)'); // storage_space_statistics
      console.log(`   原始总大小 (original_total_size): ${formatBytes(totalOriginalSize)}`); // original_total_size
      console.log(`   压缩后大小 (compressed_total_size): ${formatBytes(totalCompressedSize)}`); // compressed_total_size
      console.log(`   节省空间 (space_savings): ${formatBytes(totalOriginalSize - totalCompressedSize)} (${totalSavings}%)`); // space_savings
    }

    // 生成转换报告
    generateReport(results);

    console.log('\n🎉 转换任务完成！(conversion_task_completed)'); // conversion_task_completed

  } catch (error) {
    console.error('❌ 批量转换过程中出现严重错误 (batch_conversion_severe_error):', error); // batch_conversion_severe_error
  }
}

// 生成转换报告
function generateReport(results) {
  try {
    const reportPath = path.join(config.outputDir, 'conversion-report.json'); // conversion_report_path
    
    const report = {
      timestamp: new Date().toISOString(),
      config: config,
      summary: {
        totalFiles: results.length,
        successful: results.filter(r => r.success && !r.skipped).length,
        skipped: results.filter(r => r.success && r.skipped).length,
        failed: results.filter(r => !r.success).length
      },
      results: results.map(r => ({
        inputFile: r.inputFile.fileName,
        success: r.success,
        skipped: r.skipped || false,
        error: r.error || null,
        originalSize: r.originalSize || null,
        compressedSize: r.compressedSize || null,
        compressionRatio: r.originalSize && r.compressedSize ? 
          ((r.originalSize - r.compressedSize) / r.originalSize * 100).toFixed(1) + '%' : null
      }))
    };

    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`\n📄 转换报告已保存 (conversion_report_saved): ${reportPath}`); // conversion_report_saved
  } catch (error) {
    console.log(`⚠️  无法生成报告 (cannot_generate_report): ${error.message}`); // cannot_generate_report
  }
}

// 辅助函数：格式化字节大小
function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes'; // 0_bytes
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]; // format_bytes
}

// CLI参数处理
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  switch (args[i]) {
    case '--input':
    case '-i':
      config.inputDir = args[i + 1];
      i++;
      break;
    case '--output':
    case '-o':
      config.outputDir = args[i + 1];
      i++;
      break;
    case '--quality':
    case '-q':
      config.quality = parseInt(args[i + 1]);
      i++;
      break;
    case '--overwrite':
      config.overwriteExisting = true;
      break;
    case '--preserve-size':
      config.preserveOriginalSize = true;
      break;
    case '--subfolders':
      config.createSubfolders = true;
      break;
    case '--help':
    case '-h':
      console.log(`
通用图片批量转换工具 - WebP格式 (universal_image_batch_converter_webp_format)

使用方法:
  node convert.js [选项]

选项:
  -i, --input <路径>     输入目录路径 (input_directory_path)
  -o, --output <路径>    输出目录路径 (output_directory_path)  
  -q, --quality <数值>   压缩质量 (0-100) (compression_quality)
  --overwrite           覆盖已存在的文件 (overwrite_existing_files)
  --preserve-size       保持原始尺寸 (preserve_original_size)
  --subfolders          保持子文件夹结构 (preserve_subfolders)  
  -h, --help            显示帮助信息 (show_help_information)

示例:
  node convert.js (default_configuration)
  node convert.js -i "C:\\Images" -o "C:\\WebP" -q 90 (custom_input_output_directory_and_compression_quality)
  node convert.js --overwrite --subfolders (overwrite_existing_files_and_preserve_subfolders)
      `); // show_help_information
      process.exit(0);
  }
}

// 执行转换 execute_conversion
if (require.main === module) {
  convertImages();
}

module.exports = { convertImages, config };