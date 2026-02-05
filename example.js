// Example: Programmatic usage of the image generator

const ImageGenerator = require('./generator');

async function examples() {
  const generator = new ImageGenerator();
  await generator.init();

  // Example 1: Single image
  console.log('\n📸 Example 1: Single Image\n');
  await generator.generate({
    template: 'modern-card',
    content: {
      title: 'Welcome to CyberPen',
      body: 'Your AI-powered cybersecurity platform for comprehensive security testing',
      author: 'Hafido Akoujar'
    },
    images: {
      background: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1080&h=1080&fit=crop',
      logo: 'https://via.placeholder.com/80/667eea/ffffff?text=CP',
      avatar: 'https://via.placeholder.com/60/764ba2/ffffff?text=H'
    },
    qr: 'https://cyberpen.io',
    output: 'example-1.png'
  });

  // Example 2: Arabic content
  console.log('\n📸 Example 2: Arabic Content\n');
  await generator.generate({
    template: 'cybersec-tip',
    content: {
      title: 'نصيحة أمنية',
      body: 'قم بتحديث برامجك بانتظام لحماية نظامك من الثغرات الأمنية',
      author: 'حفيظ أكوجار',
      subtitle: 'مهندس أمن سيبراني',
      hashtags: '#أمن_المعلومات #الأمن_السيبراني'
    },
    images: {
      background: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1080&h=1080&fit=crop',
      logo: 'https://via.placeholder.com/70/3b82f6/ffffff?text=CP',
      avatar: 'https://via.placeholder.com/60/8b5cf6/ffffff?text=H'
    },
    qr: 'https://cyberpen.io',
    output: 'example-2-arabic.png'
  });

  // Example 3: Batch generation
  console.log('\n📸 Example 3: Batch Processing\n');
  const configs = [
    {
      template: 'modern-card',
      content: {
        title: 'Tip #1',
        body: 'Always validate user input',
        author: 'Security Team'
      },
      output: 'batch-1.png'
    },
    {
      template: 'modern-card',
      content: {
        title: 'Tip #2',
        body: 'Use prepared statements',
        author: 'Security Team'
      },
      output: 'batch-2.png'
    }
  ];

  await generator.generateBatch(configs);

  await generator.close();
  console.log('\n✅ All examples completed!\n');
}

// Run examples
examples().catch(console.error);
