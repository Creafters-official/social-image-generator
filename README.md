# Social Image Generator

**Automated social media image generation powered by Node.js + Puppeteer**

Generate pixel-perfect, on-brand social media images from simple JSON config files. Supports multiple templates, QR codes, logos, avatars, custom fonts, and full Arabic (RTL) text — all rendered headlessly through a real browser engine.

> Built by **[Creafters](https://creafters.com)** — crafting tools that empower creators.

---

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Templates](#templates)
- [Usage Examples](#usage-examples)
- [Platform Dimensions](#platform-dimensions)
- [Custom Fonts](#custom-fonts)
- [Creating Custom Templates](#creating-custom-templates)
- [Programmatic API](#programmatic-api)
- [Troubleshooting](#troubleshooting)
- [Connect with Creafters](#connect-with-creafters)
- [License](#license)

---

## Features

- Generate high-resolution images (1080x1080, 1200x675, etc.) from HTML templates
- Supports local files and remote URLs for backgrounds, logos, and avatars
- Built-in QR code generation from any URL
- Full Arabic and RTL text support out of the box
- Batch processing — generate dozens of images in a single run
- TypeScript-first codebase with clean programmatic API
- Zero UI required — runs entirely headless

---

## Requirements

- Node.js 18 or higher
- npm 8 or higher

Puppeteer will download its own bundled Chromium automatically during `npm install`.

---

## Installation

```bash
git clone https://github.com/creafters/social-image-generator.git
cd social-image-generator
npm install
```

---

## Quick Start

### 1. Build the project

```bash
npm run build
```

### 2. Run with the example config

```bash
npm start
```

### 3. Run with a custom config file

```bash
node dist/generator.js my-config.json
```

Generated images will appear in the `output/` directory.

---

## Project Structure

```
social-image-generator/
├── src/
│   ├── generator.ts       # Core image generation engine
│   └── types.ts           # TypeScript interfaces
├── templates/             # HTML templates (fully customisable)
│   ├── modern-card.html
│   └── cybersec-tip.html
├── assets/                # Your backgrounds, logos, avatars, fonts
├── output/                # Generated images (gitignored)
├── dist/                  # Compiled JS (gitignored, built locally)
├── config.json            # Example config — edit this to get started
├── example.js             # Standalone usage example
├── tsconfig.json
└── package.json
```

---

## Configuration

### Single image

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

### Batch (array of configs)

```json
[
  { "template": "modern-card", "output": "post-1.png" },
  { "template": "cybersec-tip", "output": "post-2.png" }
]
```

### Full configuration reference

| Field | Type | Required | Description |
|---|---|---|---|
| `template` | string | Yes | Template name (filename without `.html`) |
| `content.title` | string | No | Main title text |
| `content.body` | string | No | Main body / message |
| `content.author` | string | No | Author name |
| `content.subtitle` | string | No | Subtitle (used in `cybersec-tip`) |
| `content.hashtags` | string | No | Hashtag string (used in `cybersec-tip`) |
| `images.background` | string | No | URL or local path to background image |
| `images.logo` | string | No | URL or local path to logo |
| `images.avatar` | string | No | URL or local path to avatar |
| `qr` | string | No | URL to encode as a QR code |
| `output` | string | No | Output filename (default: `image.png`) |
| `dimensions.width` | number | No | Width in pixels (default: `1080`) |
| `dimensions.height` | number | No | Height in pixels (default: `1080`) |

---

## Templates

### `modern-card`

Clean, professional card layout. Ideal for quotes, tips, and announcements. Supports logo, avatar, and QR code.

### `cybersec-tip`

Dark, tech-focused design with full Arabic RTL support. Perfect for cybersecurity tips and technical content.

---

## Usage Examples

### Quote card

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

### Arabic cybersecurity tip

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
    "logo": "./assets/logos/logo.png",
    "avatar": "./assets/avatar.jpg"
  },
  "qr": "https://cyberpen.io",
  "output": "tip-arabic-001.png"
}
```

### Mixed remote URLs and local files

```json
{
  "template": "modern-card",
  "images": {
    "background": "https://images.unsplash.com/photo-example",
    "logo": "./assets/logos/company.png",
    "avatar": "https://github.com/username.png"
  }
}
```

---

## Platform Dimensions

| Platform | Width x Height | Aspect Ratio |
|---|---|---|
| Instagram Post | 1080 x 1080 | 1:1 |
| Instagram Story | 1080 x 1920 | 9:16 |
| X (Twitter) Post | 1200 x 675 | 16:9 |
| LinkedIn Post | 1200 x 627 | 1.91:1 |
| Facebook Post | 1200 x 630 | 1.91:1 |

---

## Custom Fonts

1. Download font files (`.ttf`, `.woff`, `.woff2`) and place them in `assets/fonts/`
2. Reference them in your template using a base64 data URL:

```html
<style>
  @font-face {
    font-family: 'YourFont';
    src: url('./assets/fonts/YourFont.woff2') format('woff2');
  }
  body {
    font-family: 'YourFont', sans-serif;
  }
</style>
```

Or use Google Fonts directly (already used in `cybersec-tip`):

```html
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap');
```

---

## Creating Custom Templates

1. Create a new `.html` file inside `templates/`
2. Use the following placeholders — they will be replaced at render time:

| Placeholder | Maps to config field |
|---|---|
| `{{title}}` | `content.title` |
| `{{body}}` | `content.body` |
| `{{author}}` | `content.author` |
| `{{subtitle}}` | `content.subtitle` |
| `{{hashtags}}` | `content.hashtags` |
| `{{background}}` | `images.background` (resolved to base64) |
| `{{logo}}` | `images.logo` (resolved to base64) |
| `{{avatar}}` | `images.avatar` (resolved to base64) |
| `{{qr}}` | QR code as base64 data URL |

3. Reference your template by its filename (without `.html`):

```json
{ "template": "your-template-name" }
```

---

## Programmatic API

```typescript
import ImageGenerator from './src/generator';

async function run() {
  const generator = new ImageGenerator();
  await generator.init();

  // Single image
  const outputPath = await generator.generate({
    template: 'modern-card',
    content: { title: 'Hello World' },
    output: 'hello.png'
  });

  console.log('Saved to:', outputPath);

  // Batch
  const results = await generator.generateBatch([
    { template: 'modern-card', output: 'image-1.png' },
    { template: 'cybersec-tip', output: 'image-2.png' }
  ]);

  await generator.close();
}

run();
```

---

## Troubleshooting

**Puppeteer install fails**

```bash
npm install puppeteer --unsafe-perm=true
```

**Fonts not loading**

- Use Google Fonts CDN links inside the template `<style>` block
- Or convert font files to base64 data URLs

**QR code not appearing**

- Confirm the `qr` field contains a valid URL
- Confirm your template contains the `{{qr}}` placeholder

**Image not loading**

- Double-check the file path is correct relative to the project root
- For remote URLs, verify they are publicly accessible
- Check the terminal output for specific error messages

---

## Connect with Creafters

This project is built and maintained by **Creafters**. Follow us for more tools, templates, and developer content:

- **Website:** [creafters.com](https://creafters.com)
- **Instagram:** [@creafters.official](https://www.instagram.com/creafters.official/)
- **X (Twitter):** [@creafters](https://x.com/creafters)
- **LinkedIn:** [Creafters](https://www.linkedin.com/company/creafters)
- **Facebook:** [Creafters](https://www.facebook.com/profile.php?id=61585733770719)

---

## License

This project is licensed under the **Creafters License**.

All rights reserved. Unauthorised reproduction, distribution, or commercial use of this software without explicit written permission from Creafters is prohibited.

&copy; 2026 Creafters. All rights reserved.
