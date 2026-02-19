const sharp = require('sharp');
const fs = require('fs').promises;
const path = require('path');

const INPUT_DIR = './public';
const OUTPUT_DIR = './public/optimized';
const INGREDIENT_DIR = './public/ingredents';

// Target sizes for different image types
const IMAGE_CONFIGS = {
    hero: { width: 1920, height: 1080, quality: 75, maxSizeKB: 150 },
    product: { width: 800, height: 1000, quality: 75, maxSizeKB: 100 },
    ingredient: { width: 600, height: 750, quality: 70, maxSizeKB: 80 },
    thumbnail: { width: 300, height: 300, quality: 65, maxSizeKB: 30 },
    logo: { width: 500, height: 500, quality: 80, maxSizeKB: 50 }
};

// Determine image type based on filename
function getImageType(filename) {
    const lower = filename.toLowerCase();
    if (lower.includes('logo') || lower.includes('shamta')) return 'logo';
    if (lower.includes('hero') || lower.includes('hmsru') || lower.includes('rwjc') || lower.includes('7zh3c2')) return 'hero';
    if (lower.includes('ingredient') || lower.includes('amla') || lower.includes('bhringraj')) return 'ingredient';
    if (lower.includes('product') || lower.includes('qzf1sl')) return 'product';
    return 'product'; // default
}

async function optimizeImage(inputPath, outputPath, config) {
    try {
        const info = await sharp(inputPath)
            .resize(config.width, config.height, {
                fit: 'inside',
                withoutEnlargement: true
            })
            .webp({ quality: config.quality })
            .toFile(outputPath);

        const sizeKB = Math.round(info.size / 1024);
        const originalSize = (await fs.stat(inputPath)).size;
        const originalSizeKB = Math.round(originalSize / 1024);
        const savings = Math.round(((originalSize - info.size) / originalSize) * 100);

        return {
            success: true,
            originalSizeKB,
            newSizeKB: sizeKB,
            savings,
            withinTarget: sizeKB <= config.maxSizeKB
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

async function processDirectory(dir, outputDir) {
    try {
        // Create output directory if it doesn't exist
        await fs.mkdir(outputDir, { recursive: true });

        const files = await fs.readdir(dir);
        const results = [];

        for (const file of files) {
            const inputPath = path.join(dir, file);
            const stat = await fs.stat(inputPath);

            // Skip directories and non-image files
            if (stat.isDirectory()) {
                console.log(`📁 Skipping directory: ${file}`);
                continue;
            }

            if (!/\.(png|jpg|jpeg|jfif)$/i.test(file)) {
                console.log(`⏭️  Skipping non-image: ${file}`);
                continue;
            }

            // Determine image type and config
            const imageType = getImageType(file);
            const config = IMAGE_CONFIGS[imageType];

            // Create output filename (convert to .webp)
            const outputFilename = file.replace(/\.(png|jpg|jpeg|jfif)$/i, '.webp');
            const outputPath = path.join(outputDir, outputFilename);

            console.log(`\n🔄 Processing: ${file}`);
            console.log(`   Type: ${imageType}`);
            console.log(`   Target: ${config.width}x${config.height}, ${config.quality}% quality, <${config.maxSizeKB}KB`);

            const result = await optimizeImage(inputPath, outputPath, config);

            if (result.success) {
                const status = result.withinTarget ? '✅' : '⚠️';
                console.log(`${status} Optimized: ${file} → ${outputFilename}`);
                console.log(`   Original: ${result.originalSizeKB}KB → New: ${result.newSizeKB}KB (${result.savings}% savings)`);

                if (!result.withinTarget) {
                    console.log(`   ⚠️  Warning: File size (${result.newSizeKB}KB) exceeds target (${config.maxSizeKB}KB)`);
                }

                results.push({
                    file,
                    ...result,
                    imageType
                });
            } else {
                console.log(`❌ Failed: ${file} - ${result.error}`);
            }
        }

        return results;
    } catch (error) {
        console.error(`❌ Error processing directory ${dir}:`, error.message);
        return [];
    }
}

async function main() {
    console.log('🚀 Starting Image Optimization for Heritage Hair Oil Website\n');
    console.log('='.repeat(70));

    // Check if sharp is installed
    try {
        require.resolve('sharp');
    } catch (e) {
        console.error('❌ Sharp is not installed. Please run: npm install sharp');
        process.exit(1);
    }

    const allResults = [];

    // Process main public directory
    console.log('\n📂 Processing main public directory...\n');
    const mainResults = await processDirectory(INPUT_DIR, OUTPUT_DIR);
    allResults.push(...mainResults);

    // Process ingredients directory if it exists
    try {
        await fs.access(INGREDIENT_DIR);
        console.log('\n📂 Processing ingredients directory...\n');
        const ingredientResults = await processDirectory(
            INGREDIENT_DIR,
            path.join(OUTPUT_DIR, 'ingredents')
        );
        allResults.push(...ingredientResults);
    } catch (error) {
        console.log('\n⏭️  No ingredients directory found, skipping...');
    }

    // Summary
    console.log('\n' + '='.repeat(70));
    console.log('\n📊 OPTIMIZATION SUMMARY\n');

    const totalOriginalSize = allResults.reduce((sum, r) => sum + r.originalSizeKB, 0);
    const totalNewSize = allResults.reduce((sum, r) => sum + r.newSizeKB, 0);
    const totalSavings = Math.round(((totalOriginalSize - totalNewSize) / totalOriginalSize) * 100);

    console.log(`Total Images Processed: ${allResults.length}`);
    console.log(`Original Total Size: ${totalOriginalSize}KB (${(totalOriginalSize / 1024).toFixed(2)}MB)`);
    console.log(`Optimized Total Size: ${totalNewSize}KB (${(totalNewSize / 1024).toFixed(2)}MB)`);
    console.log(`Total Savings: ${totalSavings}% (${totalOriginalSize - totalNewSize}KB saved)`);

    const withinTarget = allResults.filter(r => r.withinTarget).length;
    const exceedTarget = allResults.length - withinTarget;

    console.log(`\n✅ Within Target: ${withinTarget} images`);
    if (exceedTarget > 0) {
        console.log(`⚠️  Exceeds Target: ${exceedTarget} images (may need further optimization)`);
    }

    // Breakdown by type
    console.log('\n📈 Breakdown by Image Type:\n');
    const typeStats = {};
    allResults.forEach(r => {
        if (!typeStats[r.imageType]) {
            typeStats[r.imageType] = { count: 0, originalSize: 0, newSize: 0 };
        }
        typeStats[r.imageType].count++;
        typeStats[r.imageType].originalSize += r.originalSizeKB;
        typeStats[r.imageType].newSize += r.newSizeKB;
    });

    Object.entries(typeStats).forEach(([type, stats]) => {
        const savings = Math.round(((stats.originalSize - stats.newSize) / stats.originalSize) * 100);
        console.log(`  ${type.toUpperCase()}:`);
        console.log(`    Count: ${stats.count}`);
        console.log(`    Original: ${stats.originalSize}KB → Optimized: ${stats.newSize}KB (${savings}% savings)`);
    });

    console.log('\n' + '='.repeat(70));
    console.log('\n✅ Optimization complete!');
    console.log(`\n📁 Optimized images saved to: ${OUTPUT_DIR}`);
    console.log('\n💡 Next steps:');
    console.log('   1. Review optimized images in /public/optimized/');
    console.log('   2. Replace original images with optimized versions');
    console.log('   3. Update image paths in code to use .webp extensions');
    console.log('   4. Add <picture> tags for fallback support:');
    console.log('      <picture>');
    console.log('        <source srcset="image.webp" type="image/webp">');
    console.log('        <img src="image.png" alt="...">');
    console.log('      </picture>');
    console.log('\n');
}

main().catch(console.error);
