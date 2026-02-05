# Social Media Image Generator

**Automated image generation for social media posts using Node.js + Puppeteer**

Generate professional social media images from JSON config files. Supports multiple templates, QR codes, logos, avatars, custom fonts, and Arabic text.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Images
```bash
npm start
# or with custom config
node generator.js custom-config.json
```

---

## 📁 Project Structure

```
social-image-generator/
├── generator.js          # Main script
├── config.json          # Your image configs
├── package.json
├── templates/           # HTML templates
│   ├── modern-card.html
│   └── cybersec-tip.html
├── assets/              # Your assets
│   ├── backgrounds/
│   ├── logos/
│   └── fonts/
└── output/              # Generated images
```

---

## 🎨 Templates

### 1. **modern-card**
- Clean, professional design
- Good for quotes, tips, announcements
- Supports: logo, avatar, QR code

### 2. **cybersec-tip**
- Dark theme, tech-focused
- Full Arabic (RTL) support
- Perfect for security tips, technical content

---

## ⚙️ Configuration

### Single Image
```json
{
  "template": "modern-card",
  "content": {
    "title": "Your Title",
    "body": "Your message here",
    "author": "Your Name"
  },
  "images": {
    "background": "./assets/backgrounds/bg.png",
    "logo": "https://example.com/logo.png",
    "avatar": "./assets/avatar.jpg"
  },
  "qr": "https://your-website.com",
  "output": "my-post.png",
  "dimensions": {
    "width": 1080,
    "height": 1080
  }
}
```

### Multiple Images (Array)
```json
[
  { "template": "modern-card", "output": "post-1.png", ... },
  { "template": "cybersec-tip", "output": "post-2.png", ... }
]
```

---

## 🔧 Configuration Options

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `template` | string | ✅ | Template name (without .html) |
| `content.title` | string | ❌ | Main title |
| `content.body` | string | ❌ | Main content/message |
| `content.author` | string | ❌ | Author name |
| `content.subtitle` | string | ❌ | Subtitle (cybersec-tip) |
| `content.hashtags` | string | ❌ | Hashtags (cybersec-tip) |
| `images.background` | string | ❌ | URL or local path |
| `images.logo` | string | ❌ | URL or local path |
| `images.avatar` | string | ❌ | URL or local path |
| `qr` | string | ❌ | URL to encode as QR |
| `output` | string | ❌ | Output filename (default: image.png) |
| `dimensions.width` | number | ❌ | Width in pixels (default: 1080) |
| `dimensions.height` | number | ❌ | Height in pixels (default: 1080) |

---

## 📝 Usage Examples

### Example 1: Simple Quote Card
```json
{
  "template": "modern-card",
  "content": {
    "title": "Daily Motivation",
    "body": "Code is poetry written in logic",
    "author": "Hafido"
  },
  "output": "quote-001.png"
}
```

### Example 2: Cybersecurity Tip (Arabic)
```json
{
  "template": "cybersec-tip",
  "content": {
    "title": "نصيحة أمنية",
    "body": "لا تستخدم نفس كلمة المرور في أكثر من موقع",
    "author": "حفيظ أكوجار",
    "subtitle": "خبير أمن سيبراني",
    "hashtags": "#أمن_المعلومات #حماية_البيانات"
  },
  "images": {
    "logo": "./assets/logos/cyberpen.png",
    "avatar": "./assets/hafido-avatar.jpg"
  },
  "qr": "https://cyberpen.io",
  "output": "tip-arabic-001.png"
}
```

### Example 3: With URLs and Local Files Mixed
```json
{
  "template": "modern-card",
  "images": {
    "background": "https://unsplash.com/photo-xyz",
    "logo": "./assets/logos/company.png",
    "avatar": "https://github.com/username.png"
  }
}
```

---

## 🎯 Common Dimensions

| Platform | Dimensions | Aspect Ratio |
|----------|-----------|--------------|
| Instagram Post | 1080×1080 | 1:1 |
| Instagram Story | 1080×1920 | 9:16 |
| Twitter Post | 1200×675 | 16:9 |
| LinkedIn Post | 1200×627 | 1.91:1 |
| Facebook Post | 1200×630 | 1.91:1 |

---

## 🌐 Adding Custom Fonts

1. Download your font files (.ttf, .woff, .woff2)
2. Place in `assets/fonts/`
3. Update template HTML:

```html
<style>
  @font-face {
    font-family: 'YourFont';
    src: url('data:font/woff2;base64,...');
  }
  body {
    font-family: 'YourFont', sans-serif;
  }
</style>
```

Or use Google Fonts (already in cybersec-tip template):
```html
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap');
```

---

## 🔨 Creating Custom Templates

1. Create new HTML file in `templates/` directory
2. Use placeholders: `{{title}}`, `{{body}}`, `{{author}}`, etc.
3. Available placeholders:
   - `{{title}}`
   - `{{body}}`
   - `{{author}}`
   - `{{subtitle}}`
   - `{{hashtags}}`
   - `{{background}}`
   - `{{logo}}`
   - `{{avatar}}`
   - `{{qr}}`

4. Use in config:
```json
{
  "template": "your-template-name"
}
```

---

## 🚀 Advanced Usage

### Programmatic Usage
```javascript
const ImageGenerator = require('./generator');

async function generate() {
  const generator = new ImageGenerator();
  await generator.init();
  
  const result = await generator.generate({
    template: 'modern-card',
    content: { title: 'Hello World' },
    output: 'custom.png'
  });
  
  await generator.close();
  console.log('Generated:', result);
}

generate();
```

### Batch Processing
```javascript
const configs = [
  { template: 'modern-card', output: 'image-1.png' },
  { template: 'cybersec-tip', output: 'image-2.png' }
];

const results = await generator.generateBatch(configs);
```

---

## 🐛 Troubleshooting

**Puppeteer installation fails:**
```bash
npm install puppeteer --unsafe-perm=true
```

**Fonts not loading:**
- Use Google Fonts CDN
- Or convert fonts to base64 data URLs

**QR code not showing:**
- Check if `qr` field has valid URL
- Verify QR placeholder `{{qr}}` exists in template

**Image not loading:**
- Check file path is correct
- For URLs, ensure they're accessible
- Check console for error messages

---

## 📦 Dependencies

- **puppeteer**: HTML to image rendering
- **qrcode**: QR code generation
- **axios**: URL image fetching

---

## 🎓 Tips

1. **Performance**: Reuse browser instance for batch processing
2. **Quality**: Use high-res backgrounds (1080px+)
3. **Testing**: Start with placeholder images from placeholder.com
4. **Arabic**: Use `direction: rtl` in CSS for proper text flow
5. **Optimization**: Use PNG for graphics, JPG for photos

---

## 📄 License

MIT - Feel free to use for personal or commercial projects

---

## 👨‍💻 Author

**Hafido Akoujar**  
Full-Stack Developer & Cybersecurity Enthusiast

---

**Need help?** Check the example `config.json` or create an issue.
