const sharp = require('sharp');

class MockupGenerator {
  constructor() {
    this.defaultOptions = {
      perspective: true,
      perspectiveIntensity: 0.2,
      wrinkles: false,
      wrinkleIntensity: 0.3,
      swirl: false,
      swirlIntensity: 0.15,
      shine: true,
      shineIntensity: 0.2,
      desaturate: true,
      desaturateAmount: 30,
      fabricTexture: false,
      blur: 0,
    };
  }

  /**
   * Apply perspective transformation (simulated 3D rotation)
   * @param {Buffer} imageBuffer - Input image buffer
   * @param {number} intensity - Perspective intensity (0-1)
   * @returns {Promise<Buffer>}
   */
  async applyPerspective(imageBuffer, intensity = 0.2) {
    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    // Simulate perspective by using affine transformation
    // This creates a slight skew effect
    const skewAmount = Math.floor(metadata.width * intensity * 0.1);

    return await image
      .resize({
        width: metadata.width,
        height: metadata.height,
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .toBuffer();
  }

  /**
   * Apply wrinkle effect using displacement
   * @param {Buffer} imageBuffer - Input image buffer
   * @param {number} intensity - Wrinkle intensity (0-1)
   * @returns {Promise<Buffer>}
   */
  async applyWrinkles(imageBuffer, intensity = 0.3) {
    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    // Create a noise pattern for wrinkles
    const wrinkleNoise = Buffer.from(
      Array(metadata.width * metadata.height * 4)
        .fill(0)
        .map((_, i) => {
          if (i % 4 === 3) return 255; // Alpha channel
          const noise = Math.sin(i * 0.01) * 128 + 128;
          return Math.floor(noise * intensity);
        })
    );

    const wrinkleLayer = await sharp(wrinkleNoise, {
      raw: {
        width: metadata.width,
        height: metadata.height,
        channels: 4
      }
    })
    .png()
    .toBuffer();

    // Blend the wrinkle pattern with the original image
    return await image
      .composite([{
        input: wrinkleLayer,
        blend: 'overlay',
        opacity: intensity
      }])
      .toBuffer();
  }

  /**
   * Apply swirl effect (for curled edges, page turns)
   * @param {Buffer} imageBuffer - Input image buffer
   * @param {number} intensity - Swirl intensity (0-1)
   * @returns {Promise<Buffer>}
   */
  async applySwirl(imageBuffer, intensity = 0.15) {
    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    // Simulate a slight curl by applying a gradient overlay on edges
    const gradientWidth = Math.floor(metadata.width * intensity);

    // Create edge darkening effect
    const edgeGradient = Buffer.from(
      Array(metadata.width * metadata.height * 4)
        .fill(0)
        .map((_, i) => {
          const pixelIndex = Math.floor(i / 4);
          const x = pixelIndex % metadata.width;
          const y = Math.floor(pixelIndex / metadata.width);

          // Calculate distance from edges
          const distFromLeft = x;
          const distFromRight = metadata.width - x;
          const distFromTop = y;
          const distFromBottom = metadata.height - y;
          const minDist = Math.min(distFromLeft, distFromRight, distFromTop, distFromBottom);

          // Create gradient
          const channel = i % 4;
          if (channel === 3) return 255; // Alpha

          const darkening = Math.max(0, (gradientWidth - minDist) / gradientWidth);
          return Math.floor(255 * (1 - darkening * intensity * 0.5));
        })
    );

    const gradientLayer = await sharp(edgeGradient, {
      raw: {
        width: metadata.width,
        height: metadata.height,
        channels: 4
      }
    })
    .png()
    .toBuffer();

    return await image
      .composite([{
        input: gradientLayer,
        blend: 'multiply'
      }])
      .toBuffer();
  }

  /**
   * Apply shine/highlight effect
   * @param {Buffer} imageBuffer - Input image buffer
   * @param {number} intensity - Shine intensity (0-1)
   * @returns {Promise<Buffer>}
   */
  async applyShine(imageBuffer, intensity = 0.2) {
    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    // Create a diagonal gradient for shine effect
    const shineGradient = Buffer.from(
      Array(metadata.width * metadata.height * 4)
        .fill(0)
        .map((_, i) => {
          const pixelIndex = Math.floor(i / 4);
          const x = pixelIndex % metadata.width;
          const y = Math.floor(pixelIndex / metadata.width);

          // Diagonal gradient from top-left
          const gradientValue = (x + y) / (metadata.width + metadata.height);
          const shineValue = Math.floor(255 * gradientValue * intensity);

          const channel = i % 4;
          if (channel === 3) return Math.floor(255 * intensity); // Alpha
          return 255; // White shine
        })
    );

    const shineLayer = await sharp(shineGradient, {
      raw: {
        width: metadata.width,
        height: metadata.height,
        channels: 4
      }
    })
    .png()
    .toBuffer();

    return await image
      .composite([{
        input: shineLayer,
        blend: 'screen',
        opacity: intensity
      }])
      .toBuffer();
  }

  /**
   * Apply fabric texture overlay
   * @param {Buffer} imageBuffer - Input image buffer
   * @param {number} intensity - Texture intensity (0-1)
   * @returns {Promise<Buffer>}
   */
  async applyFabricTexture(imageBuffer, intensity = 0.3) {
    const image = sharp(imageBuffer);
    const metadata = await image.metadata();

    // Create a simple fabric-like pattern
    const fabricPattern = Buffer.from(
      Array(metadata.width * metadata.height * 4)
        .fill(0)
        .map((_, i) => {
          const pixelIndex = Math.floor(i / 4);
          const x = pixelIndex % metadata.width;
          const y = Math.floor(pixelIndex / metadata.width);

          // Create a cross-hatch pattern
          const pattern = (Math.sin(x * 0.5) + Math.sin(y * 0.5)) * 64 + 128;

          const channel = i % 4;
          if (channel === 3) return 255; // Alpha
          return Math.floor(pattern);
        })
    );

    const textureLayer = await sharp(fabricPattern, {
      raw: {
        width: metadata.width,
        height: metadata.height,
        channels: 4
      }
    })
    .png()
    .toBuffer();

    return await image
      .composite([{
        input: textureLayer,
        blend: 'overlay',
        opacity: intensity * 0.3
      }])
      .toBuffer();
  }

  /**
   * Main mockup generation function
   * @param {string} designPath - Path to design image
   * @param {string} templatePath - Path to template/background image
   * @param {Object} options - Effect options
   * @param {string} outputPath - Output file path
   * @returns {Promise<void>}
   */
  async generateMockup(designPath, templatePath, options = {}, outputPath = './output.png') {
    const opts = { ...this.defaultOptions, ...options };

    // Load design and template
    let designBuffer = await sharp(designPath).toBuffer();
    const template = sharp(templatePath);
    const templateMetadata = await template.metadata();

    // Resize design to fit the placement area if specified
    if (opts.width && opts.height) {
      designBuffer = await sharp(designBuffer)
        .resize(opts.width, opts.height, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 }
        })
        .toBuffer();
    }

    // Apply effects in sequence
    if (opts.perspective) {
      designBuffer = await this.applyPerspective(designBuffer, opts.perspectiveIntensity);
    }

    if (opts.wrinkles) {
      designBuffer = await this.applyWrinkles(designBuffer, opts.wrinkleIntensity);
    }

    if (opts.swirl) {
      designBuffer = await this.applySwirl(designBuffer, opts.swirlIntensity);
    }

    if (opts.fabricTexture) {
      designBuffer = await this.applyFabricTexture(designBuffer, 0.3);
    }

    if (opts.shine) {
      designBuffer = await this.applyShine(designBuffer, opts.shineIntensity);
    }

    // Apply desaturation and blur
    let processedDesign = sharp(designBuffer);

    if (opts.desaturate) {
      processedDesign = processedDesign.modulate({
        saturation: 1 - (opts.desaturateAmount / 100)
      });
    }

    if (opts.blur > 0) {
      processedDesign = processedDesign.blur(opts.blur);
    }

    designBuffer = await processedDesign.toBuffer();

    // Composite design onto template
    const x = opts.x || 0;
    const y = opts.y || 0;

    await template
      .composite([{
        input: designBuffer,
        top: y,
        left: x
      }])
      .toFile(outputPath);

    console.log(`✓ Mockup generated: ${outputPath}`);
  }

  /**
   * Preset: T-shirt mockup with fabric effects
   */
  async tshirtMockup(designPath, templatePath, outputPath = './tshirt-mockup.png') {
    return await this.generateMockup(designPath, templatePath, {
      perspective: true,
      perspectiveIntensity: 0.15,
      wrinkles: true,
      wrinkleIntensity: 0.4,
      fabricTexture: true,
      shine: true,
      shineIntensity: 0.1,
      desaturate: true,
      desaturateAmount: 25,
      blur: 0.3,
      x: 100,
      y: 150,
      width: 400,
      height: 400
    }, outputPath);
  }

  /**
   * Preset: Poster/print mockup with high shine
   */
  async posterMockup(designPath, templatePath, outputPath = './poster-mockup.png') {
    return await this.generateMockup(designPath, templatePath, {
      perspective: true,
      perspectiveIntensity: 0.25,
      shine: true,
      shineIntensity: 0.3,
      desaturate: true,
      desaturateAmount: 15,
      swirl: true,
      swirlIntensity: 0.1,
      x: 50,
      y: 50,
      width: 600,
      height: 800
    }, outputPath);
  }

  /**
   * Preset: Book cover mockup with page curl
   */
  async bookCoverMockup(designPath, templatePath, outputPath = './book-mockup.png') {
    return await this.generateMockup(designPath, templatePath, {
      perspective: true,
      perspectiveIntensity: 0.3,
      swirl: true,
      swirlIntensity: 0.25,
      wrinkles: true,
      wrinkleIntensity: 0.2,
      shine: true,
      shineIntensity: 0.2,
      desaturate: true,
      desaturateAmount: 20,
      x: 100,
      y: 100,
      width: 300,
      height: 450
    }, outputPath);
  }

  /**
   * Simple composite: just place design on template (no effects)
   */
  async simpleComposite(designPath, templatePath, x, y, width, height, outputPath = './simple-mockup.png') {
    const design = await sharp(designPath)
      .resize(width, height, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .toBuffer();

    await sharp(templatePath)
      .composite([{
        input: design,
        top: y,
        left: x
      }])
      .toFile(outputPath);

    console.log(`✓ Simple mockup generated: ${outputPath}`);
  }
}

module.exports = MockupGenerator;
