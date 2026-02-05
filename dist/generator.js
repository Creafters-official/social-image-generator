"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const puppeteer_1 = __importDefault(require("puppeteer"));
const qrcode_1 = __importDefault(require("qrcode"));
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const axios_1 = __importDefault(require("axios"));
class ImageGenerator {
    constructor() {
        this.browser = null;
        this.templatesDir = path_1.default.join(__dirname, '../templates');
        this.outputDir = path_1.default.join(__dirname, '../output');
    }
    async init() {
        this.browser = await puppeteer_1.default.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
    }
    async close() {
        if (this.browser) {
            await this.browser.close();
        }
    }
    async generateQR(url) {
        try {
            return await qrcode_1.default.toDataURL(url, {
                width: 200,
                margin: 1,
                color: { dark: '#000000', light: '#ffffff' }
            });
        }
        catch (error) {
            console.error('QR generation failed:', error.message);
            return null;
        }
    }
    async loadImage(imagePath) {
        // Check if URL or local file
        if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
            try {
                const response = await axios_1.default.get(imagePath, { responseType: 'arraybuffer' });
                const base64 = Buffer.from(response.data).toString('base64');
                const mimeType = response.headers['content-type'] || 'image/png';
                return `data:${mimeType};base64,${base64}`;
            }
            catch (error) {
                console.error(`Failed to load URL ${imagePath}:`, error.message);
                return null;
            }
        }
        else {
            // Local file
            try {
                const fullPath = path_1.default.resolve(imagePath);
                const imageBuffer = await fs_1.promises.readFile(fullPath);
                const ext = path_1.default.extname(imagePath).toLowerCase();
                const mimeTypes = {
                    '.png': 'image/png',
                    '.jpg': 'image/jpeg',
                    '.jpeg': 'image/jpeg',
                    '.webp': 'image/webp',
                    '.gif': 'image/gif'
                };
                const mimeType = mimeTypes[ext] || 'image/png';
                return `data:${mimeType};base64,${imageBuffer.toString('base64')}`;
            }
            catch (error) {
                console.error(`Failed to load file ${imagePath}:`, error.message);
                return null;
            }
        }
    }
    async loadTemplate(templateName) {
        const templatePath = path_1.default.join(this.templatesDir, `${templateName}.html`);
        try {
            return await fs_1.promises.readFile(templatePath, 'utf-8');
        }
        catch (error) {
            throw new Error(`Template ${templateName} not found`);
        }
    }
    async generate(config) {
        console.log(`🎨 Generating: ${config.output || 'image.png'}`);
        // Ensure output directory exists
        await fs_1.promises.mkdir(this.outputDir, { recursive: true });
        // Load template
        let html = await this.loadTemplate(config.template);
        // Generate QR code if needed
        let qrData = '';
        if (config.qr) {
            qrData = (await this.generateQR(config.qr)) || '';
        }
        // Load images
        const images = {};
        if (config.images) {
            for (const [key, imagePath] of Object.entries(config.images)) {
                if (imagePath) {
                    images[key] = (await this.loadImage(imagePath)) || '';
                }
            }
        }
        // Replace placeholders
        html = html
            .replace(/\{\{title\}\}/g, config.content?.title || '')
            .replace(/\{\{body\}\}/g, config.content?.body || '')
            .replace(/\{\{author\}\}/g, config.content?.author || '')
            .replace(/\{\{subtitle\}\}/g, config.content?.subtitle || '')
            .replace(/\{\{hashtags\}\}/g, config.content?.hashtags || '')
            .replace(/\{\{qr\}\}/g, qrData || '')
            .replace(/\{\{background\}\}/g, images.background || '')
            .replace(/\{\{logo\}\}/g, images.logo || '')
            .replace(/\{\{avatar\}\}/g, images.avatar || '');
        if (!this.browser) {
            throw new Error('Browser not initialized. Call init() first.');
        }
        // Render with Puppeteer
        const page = await this.browser.newPage();
        const width = config.dimensions?.width || 1080;
        const height = config.dimensions?.height || 1080;
        await page.setViewport({ width, height });
        await page.setContent(html, { waitUntil: 'networkidle0' });
        // Take screenshot
        const outputPath = path_1.default.join(this.outputDir, config.output || 'image.png');
        await page.screenshot({
            path: outputPath,
            type: 'png',
            omitBackground: false
        });
        await page.close();
        console.log(`✅ Saved: ${outputPath}`);
        return outputPath;
    }
    async generateBatch(configs) {
        const results = [];
        for (const config of configs) {
            try {
                const result = await this.generate(config);
                results.push({ success: true, path: result });
            }
            catch (error) {
                console.error(`❌ Failed:`, error.message);
                results.push({ success: false, error: error.message });
            }
        }
        return results;
    }
}
// Main execution
async function main() {
    const configPath = process.argv[2] || './config.json';
    try {
        const configData = await fs_1.promises.readFile(configPath, 'utf-8');
        const config = JSON.parse(configData);
        const generator = new ImageGenerator();
        await generator.init();
        // Check if single config or array
        const configs = Array.isArray(config) ? config : [config];
        console.log(`\n🚀 Starting generation of ${configs.length} image(s)...\n`);
        const results = await generator.generateBatch(configs);
        await generator.close();
        const successCount = results.filter(r => r.success).length;
        console.log(`\n✨ Done! Generated ${successCount}/${configs.length} images\n`);
    }
    catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}
// Run if called directly
if (require.main === module) {
    main();
}
exports.default = ImageGenerator;
//# sourceMappingURL=generator.js.map