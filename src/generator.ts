import puppeteer, { Browser } from 'puppeteer';
import QRCode from 'qrcode';
import { promises as fs } from 'fs';
import path from 'path';
import axios from 'axios';
import { ImageConfig, GenerationResult } from './types';

class ImageGenerator {
  private browser: Browser | null = null;
  private templatesDir: string;
  private outputDir: string;

  constructor() {
    this.templatesDir = path.join(__dirname, '../templates');
    this.outputDir = path.join(__dirname, '../output');
  }

  async init(): Promise<void> {
    this.browser = await puppeteer.launch({
      headless: true,  // ✅ Changed from 'new' to true
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }

  async close(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
    }
  }

  private async generateQR(url: string): Promise<string | null> {
    try {
      return await QRCode.toDataURL(url, {
        width: 200,
        margin: 1,
        color: { dark: '#000000', light: '#ffffff' }
      });
    } catch (error) {
      console.error('QR generation failed:', (error as Error).message);
      return null;
    }
  }

  private async loadImage(imagePath: string): Promise<string | null> {
    // Check if URL or local file
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      try {
        const response = await axios.get(imagePath, { responseType: 'arraybuffer' });
        const base64 = Buffer.from(response.data).toString('base64');
        const mimeType = response.headers['content-type'] || 'image/png';
        return `data:${mimeType};base64,${base64}`;
      } catch (error) {
        console.error(`Failed to load URL ${imagePath}:`, (error as Error).message);
        return null;
      }
    } else {
      // Local file
      try {
        const fullPath = path.resolve(imagePath);
        const imageBuffer = await fs.readFile(fullPath);
        const ext = path.extname(imagePath).toLowerCase();
        const mimeTypes: Record<string, string> = {
          '.png': 'image/png',
          '.jpg': 'image/jpeg',
          '.jpeg': 'image/jpeg',
          '.webp': 'image/webp',
          '.gif': 'image/gif'
        };
        const mimeType = mimeTypes[ext] || 'image/png';
        return `data:${mimeType};base64,${imageBuffer.toString('base64')}`;
      } catch (error) {
        console.error(`Failed to load file ${imagePath}:`, (error as Error).message);
        return null;
      }
    }
  }

  private async loadTemplate(templateName: string): Promise<string> {
    const templatePath = path.join(this.templatesDir, `${templateName}.html`);
    try {
      return await fs.readFile(templatePath, 'utf-8');
    } catch (error) {
      throw new Error(`Template ${templateName} not found`);
    }
  }

  async generate(config: ImageConfig): Promise<string> {
    console.log(`🎨 Generating: ${config.output || 'image.png'}`);

    // Ensure output directory exists
    await fs.mkdir(this.outputDir, { recursive: true });

    // Load template
    let html = await this.loadTemplate(config.template);

    // Generate QR code if needed
    let qrData = '';
    if (config.qr) {
      qrData = (await this.generateQR(config.qr)) || '';
    }

    // Load images
    const images: Record<string, string> = {};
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
    await page.setContent(html, { 
  waitUntil: 'domcontentloaded',
  timeout: 60000 
});

    // Take screenshot
    const outputPath = path.join(this.outputDir, config.output || 'image.png');
    await page.screenshot({
      path: outputPath,
      type: 'png',
      omitBackground: false
    });

    await page.close();

    console.log(`✅ Saved: ${outputPath}`);
    return outputPath;
  }

  async generateBatch(configs: ImageConfig[]): Promise<GenerationResult[]> {
    const results: GenerationResult[] = [];
    for (const config of configs) {
      try {
        const result = await this.generate(config);
        results.push({ success: true, path: result });
      } catch (error) {
        console.error(`❌ Failed:`, (error as Error).message);
        results.push({ success: false, error: (error as Error).message });
      }
    }
    return results;
  }
}

// Main execution
async function main(): Promise<void> {
  const configPath = process.argv[2] || './config.json';

  try {
    const configData = await fs.readFile(configPath, 'utf-8');
    const config: ImageConfig | ImageConfig[] = JSON.parse(configData);

    const generator = new ImageGenerator();
    await generator.init();

    // Check if single config or array
    const configs = Array.isArray(config) ? config : [config];

    console.log(`\n🚀 Starting generation of ${configs.length} image(s)...\n`);

    const results = await generator.generateBatch(configs);

    await generator.close();

    const successCount = results.filter(r => r.success).length;
    console.log(`\n✨ Done! Generated ${successCount}/${configs.length} images\n`);

  } catch (error) {
    console.error('❌ Error:', (error as Error).message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

export default ImageGenerator;