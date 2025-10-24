# Mockup Generator with Sharp

Create realistic mockups with advanced effects like warping, wrinkles, swirl, shine, and more using Node.js and Sharp.

Perfect for generating product mockups (t-shirts, posters, book covers, etc.) programmatically via API or library.

## Features

- **Perspective transformation** - Simulated 3D rotation effect
- **Wrinkle effects** - Realistic fabric creases and folds
- **Swirl effects** - Curled edges and page turns
- **Shine/highlights** - Glossy and matte finishes
- **Desaturation** - Authentic printed/fabric color appearance
- **Fabric texture** - Woven material overlay
- **Blur** - Soft focus for realism
- **Smart compositing** - Layer designs onto templates with precise positioning

## Quick Start

### Installation

```bash
npm install
```

### Run Demo

```bash
npm run demo
```

This creates sample images and generates 5 mockups with different effect combinations!

### Basic Usage

```javascript
const MockupGenerator = require('./mockup-generator');

const generator = new MockupGenerator();

// Use preset for t-shirt mockup
await generator.tshirtMockup('./logo.png', './tshirt-template.png');

// Use preset for poster mockup
await generator.posterMockup('./artwork.png', './poster-template.png');

// Custom mockup with specific effects
await generator.generateMockup(
  './design.png',
  './template.png',
  {
    perspective: true,
    wrinkles: true,
    shine: true,
    desaturate: true,
    x: 100,
    y: 150,
    width: 400,
    height: 400
  },
  './output.png'
);
```

## API Reference

### Constructor

```javascript
const generator = new MockupGenerator();
```

### Methods

#### `generateMockup(designPath, templatePath, options, outputPath)`

Main method for generating mockups with custom effects.

**Parameters:**
- `designPath` (string) - Path to your design image
- `templatePath` (string) - Path to template/background image
- `options` (object) - Effect configuration (see below)
- `outputPath` (string) - Where to save the result

**Options:**

```javascript
{
  // Placement
  x: 0,                    // X position on template
  y: 0,                    // Y position on template
  width: null,             // Design width (null = original)
  height: null,            // Design height (null = original)

  // Effects
  perspective: true,       // Apply perspective transformation
  perspectiveIntensity: 0.2,  // 0-1, strength of perspective

  wrinkles: false,         // Apply wrinkle effect
  wrinkleIntensity: 0.3,   // 0-1, strength of wrinkles

  swirl: false,            // Apply swirl/curl effect
  swirlIntensity: 0.15,    // 0-1, strength of swirl

  shine: true,             // Apply shine/highlight
  shineIntensity: 0.2,     // 0-1, strength of shine

  desaturate: true,        // Reduce color saturation
  desaturateAmount: 30,    // 0-100, percentage to desaturate

  fabricTexture: false,    // Add fabric texture overlay
  blur: 0,                 // 0+, blur radius
}
```

#### Preset Methods

Pre-configured mockup generators for common use cases:

```javascript
// T-shirt mockup
await generator.tshirtMockup(designPath, templatePath, outputPath);

// Poster mockup
await generator.posterMockup(designPath, templatePath, outputPath);

// Book cover mockup
await generator.bookCoverMockup(designPath, templatePath, outputPath);

// Simple composite (no effects)
await generator.simpleComposite(designPath, templatePath, x, y, width, height, outputPath);
```

### Individual Effect Methods

You can also apply effects individually:

```javascript
// Apply perspective
const buffer = await generator.applyPerspective(imageBuffer, 0.25);

// Apply wrinkles
const buffer = await generator.applyWrinkles(imageBuffer, 0.4);

// Apply swirl
const buffer = await generator.applySwirl(imageBuffer, 0.2);

// Apply shine
const buffer = await generator.applyShine(imageBuffer, 0.3);

// Apply fabric texture
const buffer = await generator.applyFabricTexture(imageBuffer, 0.3);
```

## Examples

### Example 1: T-Shirt Mockup

```javascript
const generator = new MockupGenerator();

await generator.tshirtMockup(
  './logo.png',
  './tshirt-template.png',
  './tshirt-mockup.png'
);
```

This applies:
- Moderate perspective
- Realistic wrinkles
- Fabric texture
- Subtle shine
- Color desaturation
- Slight blur

### Example 2: Glossy Poster

```javascript
await generator.posterMockup(
  './artwork.png',
  './poster-template.png',
  './poster-mockup.png'
);
```

This applies:
- Strong perspective
- High shine
- Minimal desaturation
- Edge swirl

### Example 3: Custom Configuration

```javascript
await generator.generateMockup(
  './design.png',
  './template.png',
  {
    perspective: true,
    perspectiveIntensity: 0.3,
    wrinkles: true,
    wrinkleIntensity: 0.5,
    shine: true,
    shineIntensity: 0.25,
    desaturate: true,
    desaturateAmount: 35,
    blur: 0.4,
    x: 150,
    y: 200,
    width: 500,
    height: 500
  },
  './custom-mockup.png'
);
```

### Example 4: Minimal Clean Look

```javascript
await generator.generateMockup(
  './design.png',
  './template.png',
  {
    perspective: true,
    perspectiveIntensity: 0.1,
    shine: true,
    shineIntensity: 0.15,
    x: 100,
    y: 100,
    width: 400,
    height: 400
  },
  './clean-mockup.png'
);
```

## Effect Guide

### When to Use Each Effect

| Effect | Use Case | Recommended Intensity |
|--------|----------|----------------------|
| **Perspective** | Almost all mockups | 0.1-0.3 |
| **Wrinkles** | T-shirts, fabric, textiles | 0.3-0.5 |
| **Swirl** | Books, papers, curved surfaces | 0.15-0.3 |
| **Shine** | All mockups for realism | 0.15-0.3 |
| **Desaturate** | Printed/fabric materials | 20-40% |
| **Fabric Texture** | T-shirts, cloth products | 0.3 |
| **Blur** | Very realistic mockups | 0.2-0.5 |

### Effect Intensity Guide

- **0.1-0.2**: Subtle, professional
- **0.2-0.3**: Balanced, realistic
- **0.3-0.5**: Strong, artistic
- **0.5+**: Extreme, stylized

## File Requirements

### Design Image
- Format: PNG, JPG, or any format Sharp supports
- Recommended: PNG with transparent background
- Resolution: 300+ DPI for print quality

### Template Image
- Format: PNG, JPG, or any format Sharp supports
- Should have space/area for design placement
- Can include shadows, backgrounds, props

## Project Structure

```
mockup-generator/
├── mockup-generator.js   # Main MockupGenerator class
├── package.json          # Dependencies and scripts
├── example-usage.js      # Usage examples
├── demo.js              # Demo with sample generation
├── README.md            # This file
├── .gitignore           # Git ignore file
├── design.png           # (Generated by demo)
├── template.png         # (Generated by demo)
└── outputs/             # Generated mockups
```

## Scripts

```bash
# Run demo (creates samples and mockups)
npm run demo

# Run examples (requires your own images)
npm start

# Manual test
node demo.js
```

## Advanced Usage

### Building an API

```javascript
const express = require('express');
const multer = require('multer');
const MockupGenerator = require('./mockup-generator');

const app = express();
const upload = multer({ dest: 'uploads/' });
const generator = new MockupGenerator();

app.post('/api/mockup', upload.fields([
  { name: 'design', maxCount: 1 },
  { name: 'template', maxCount: 1 }
]), async (req, res) => {
  const designPath = req.files.design[0].path;
  const templatePath = req.files.template[0].path;

  const outputPath = `./outputs/${Date.now()}.png`;

  await generator.generateMockup(
    designPath,
    templatePath,
    req.body, // options from request
    outputPath
  );

  res.sendFile(outputPath);
});

app.listen(3000);
```

### Batch Processing

```javascript
const designs = ['logo1.png', 'logo2.png', 'logo3.png'];
const generator = new MockupGenerator();

for (const design of designs) {
  await generator.tshirtMockup(
    design,
    './tshirt-template.png',
    `./outputs/${design.replace('.png', '-mockup.png')}`
  );
}
```

### Custom Effect Pipeline

```javascript
let buffer = await sharp('./design.png').toBuffer();

// Apply effects manually in custom order
buffer = await generator.applyPerspective(buffer, 0.25);
buffer = await generator.applyWrinkles(buffer, 0.4);
buffer = await generator.applyShine(buffer, 0.2);

// Composite onto template
await sharp('./template.png')
  .composite([{ input: buffer, top: 100, left: 100 }])
  .toFile('./custom-pipeline.png');
```

## Limitations and Notes

### Current Implementation

This implementation uses Sharp's built-in capabilities for effects. The warping/distortion effects are simulated rather than true geometric transformations.

### For More Advanced Warping

If you need more sophisticated warping (true mesh deformation, 3D perspective with depth), consider:

1. **Python + OpenCV** - More advanced transformation matrices
2. **ImageMagick** - Distort operations with mesh grids
3. **Photoshop API** - Native smart object support
4. **Canvas API** - Browser-based transformations

### Performance

- Processing time: ~100-500ms per mockup (depends on resolution and effects)
- Suitable for real-time API usage
- Can process images up to 8000x8000 pixels

## Troubleshooting

### "Cannot find module 'sharp'"

Run: `npm install`

### Output looks wrong

- Check x, y, width, height values
- Ensure design fits within template dimensions
- Try adjusting effect intensities

### Effects too strong/weak

Adjust intensity values:
- Lower values (0.1-0.2) for subtle effects
- Higher values (0.4-0.6) for dramatic effects

### Low quality output

- Use high-resolution source images (300+ DPI)
- Ensure template is high quality
- Reduce blur value if image looks too soft

### Design doesn't fit template

- Adjust width and height in options
- Verify x and y positioning
- Use simpleComposite() first to test placement

## Contributing

Feel free to extend this library with:
- More preset methods
- New effect types
- Performance optimizations
- Advanced warping algorithms

## License

MIT

## Dependencies

- **Sharp** - High-performance image processing
  - Version: ^0.33.0
  - License: Apache-2.0
  - Documentation: https://sharp.pixelplumbing.com/

## Support

For issues, questions, or feature requests, please check:
- Sharp documentation: https://sharp.pixelplumbing.com/
- Node.js version: Requires 14+

## Next Steps

1. Run `npm run demo` to see examples
2. Try with your own designs and templates
3. Experiment with different effect combinations
4. Build an API or automation pipeline
5. Customize effects for your specific use case

Happy mocking up!
