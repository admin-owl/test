const sharp = require('sharp');
const fs = require('fs');
const MockupGenerator = require('./mockup-generator');

/**
 * Create sample design image (colorful logo/graphic)
 */
async function createSampleDesign() {
  console.log('Creating sample design image...');

  const width = 800;
  const height = 800;

  // Create a colorful gradient design with text
  const svg = `
    <svg width="${width}" height="${height}">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:rgb(255,99,71);stop-opacity:1" />
          <stop offset="50%" style="stop-color:rgb(255,215,0);stop-opacity:1" />
          <stop offset="100%" style="stop-color:rgb(138,43,226);stop-opacity:1" />
        </linearGradient>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#grad1)" />

      <circle cx="400" cy="300" r="150" fill="white" opacity="0.3" />
      <circle cx="500" cy="400" r="100" fill="white" opacity="0.3" />

      <text x="50%" y="45%" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="120" font-weight="bold" fill="white" opacity="0.9">
        YOUR
      </text>
      <text x="50%" y="60%" text-anchor="middle" font-family="Arial, sans-serif"
            font-size="120" font-weight="bold" fill="white" opacity="0.9">
        DESIGN
      </text>

      <rect x="300" y="620" width="200" height="8" fill="white" opacity="0.8" />
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .png()
    .toFile('./design.png');

  console.log('✓ Sample design created: ./design.png');
}

/**
 * Create sample template image (background/mockup base)
 */
async function createSampleTemplate() {
  console.log('Creating sample template image...');

  const width = 1200;
  const height = 1400;

  // Create a simple template with a wooden texture background
  const svg = `
    <svg width="${width}" height="${height}">
      <defs>
        <pattern id="wood" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" fill="#8B7355"/>
          <line x1="0" y1="0" x2="100" y2="100" stroke="#654321" stroke-width="2" opacity="0.3"/>
          <line x1="0" y1="50" x2="100" y2="50" stroke="#A0826D" stroke-width="1" opacity="0.5"/>
        </pattern>
      </defs>

      <rect width="${width}" height="${height}" fill="url(#wood)" />

      <!-- Shadow area where design will be placed -->
      <rect x="80" y="130" width="440" height="440" fill="black" opacity="0.1" />

      <!-- Frame/border -->
      <rect x="70" y="120" width="460" height="460" fill="none" stroke="#333" stroke-width="3" opacity="0.3"/>
    </svg>
  `;

  await sharp(Buffer.from(svg))
    .png()
    .toFile('./template.png');

  console.log('✓ Sample template created: ./template.png');
}

/**
 * Run the demo with various effect combinations
 */
async function runDemo() {
  console.log('='.repeat(60));
  console.log('  MOCKUP GENERATOR DEMO');
  console.log('='.repeat(60));
  console.log();

  // Create outputs directory
  if (!fs.existsSync('./outputs')) {
    fs.mkdirSync('./outputs');
    console.log('✓ Created outputs directory\n');
  }

  // Step 1: Create sample images
  await createSampleDesign();
  await createSampleTemplate();
  console.log();

  // Step 2: Generate mockups with different effects
  const generator = new MockupGenerator();

  console.log('Generating mockups with different effects...\n');

  // Demo 1: All effects combined
  console.log('1. All effects combined (realistic mockup)');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      perspective: true,
      perspectiveIntensity: 0.25,
      wrinkles: true,
      wrinkleIntensity: 0.35,
      swirl: true,
      swirlIntensity: 0.2,
      shine: true,
      shineIntensity: 0.25,
      desaturate: true,
      desaturateAmount: 30,
      fabricTexture: true,
      blur: 0.4,
      x: 100,
      y: 150,
      width: 400,
      height: 400
    },
    './outputs/demo1-all-effects.png'
  );

  // Demo 2: Minimal effects (clean look)
  console.log('2. Minimal effects (clean modern look)');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      perspective: true,
      perspectiveIntensity: 0.1,
      shine: true,
      shineIntensity: 0.15,
      desaturate: true,
      desaturateAmount: 10,
      x: 100,
      y: 150,
      width: 400,
      height: 400
    },
    './outputs/demo2-minimal.png'
  );

  // Demo 3: Fabric focus (t-shirt style)
  console.log('3. Fabric effects (t-shirt/textile style)');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      wrinkles: true,
      wrinkleIntensity: 0.5,
      fabricTexture: true,
      desaturate: true,
      desaturateAmount: 35,
      blur: 0.3,
      x: 100,
      y: 150,
      width: 400,
      height: 400
    },
    './outputs/demo3-fabric.png'
  );

  // Demo 4: Glossy/shiny (poster style)
  console.log('4. Glossy effect (poster/print style)');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      perspective: true,
      perspectiveIntensity: 0.2,
      shine: true,
      shineIntensity: 0.4,
      swirl: true,
      swirlIntensity: 0.15,
      desaturate: true,
      desaturateAmount: 15,
      x: 100,
      y: 150,
      width: 400,
      height: 400
    },
    './outputs/demo4-glossy.png'
  );

  // Demo 5: Heavy distortion (vintage/worn look)
  console.log('5. Heavy effects (vintage/worn look)');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      perspective: true,
      perspectiveIntensity: 0.35,
      wrinkles: true,
      wrinkleIntensity: 0.6,
      swirl: true,
      swirlIntensity: 0.3,
      shine: true,
      shineIntensity: 0.2,
      desaturate: true,
      desaturateAmount: 45,
      blur: 0.6,
      x: 100,
      y: 150,
      width: 400,
      height: 400
    },
    './outputs/demo5-vintage.png'
  );

  console.log();
  console.log('='.repeat(60));
  console.log('  DEMO COMPLETE!');
  console.log('='.repeat(60));
  console.log();
  console.log('Generated files:');
  console.log('  - ./design.png (sample design)');
  console.log('  - ./template.png (sample template)');
  console.log('  - ./outputs/demo1-all-effects.png');
  console.log('  - ./outputs/demo2-minimal.png');
  console.log('  - ./outputs/demo3-fabric.png');
  console.log('  - ./outputs/demo4-glossy.png');
  console.log('  - ./outputs/demo5-vintage.png');
  console.log();
  console.log('Try opening these files to see the different effects!');
  console.log();
}

// Run the demo
if (require.main === module) {
  runDemo().catch(console.error);
}

module.exports = { createSampleDesign, createSampleTemplate, runDemo };
