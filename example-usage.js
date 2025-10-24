const MockupGenerator = require('./mockup-generator');

async function runExamples() {
  const generator = new MockupGenerator();

  console.log('MockupGenerator Examples\n');

  // Example 1: Using preset methods
  console.log('Example 1: T-shirt mockup (preset)');
  await generator.tshirtMockup(
    './design.png',
    './template-tshirt.png',
    './outputs/example1-tshirt.png'
  );

  // Example 2: Poster mockup
  console.log('\nExample 2: Poster mockup (preset)');
  await generator.posterMockup(
    './design.png',
    './template-poster.png',
    './outputs/example2-poster.png'
  );

  // Example 3: Book cover mockup
  console.log('\nExample 3: Book cover mockup (preset)');
  await generator.bookCoverMockup(
    './design.png',
    './template-book.png',
    './outputs/example3-book.png'
  );

  // Example 4: Custom options - strong effects
  console.log('\nExample 4: Custom mockup with strong effects');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      perspective: true,
      perspectiveIntensity: 0.4,
      wrinkles: true,
      wrinkleIntensity: 0.6,
      swirl: true,
      swirlIntensity: 0.3,
      shine: true,
      shineIntensity: 0.35,
      desaturate: true,
      desaturateAmount: 40,
      fabricTexture: true,
      blur: 0.5,
      x: 150,
      y: 200,
      width: 500,
      height: 500
    },
    './outputs/example4-custom-strong.png'
  );

  // Example 5: Custom options - subtle effects
  console.log('\nExample 5: Custom mockup with subtle effects');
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
      blur: 0.2,
      x: 100,
      y: 100,
      width: 400,
      height: 400
    },
    './outputs/example5-custom-subtle.png'
  );

  // Example 6: Simple composite (no effects)
  console.log('\nExample 6: Simple composite (no effects)');
  await generator.simpleComposite(
    './design.png',
    './template.png',
    100, // x
    100, // y
    300, // width
    300, // height
    './outputs/example6-simple.png'
  );

  // Example 7: Only wrinkles and fabric texture
  console.log('\nExample 7: Fabric-focused mockup');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      wrinkles: true,
      wrinkleIntensity: 0.5,
      fabricTexture: true,
      desaturate: true,
      desaturateAmount: 30,
      x: 100,
      y: 100,
      width: 400,
      height: 400
    },
    './outputs/example7-fabric.png'
  );

  // Example 8: Glossy/shiny effect
  console.log('\nExample 8: Glossy poster effect');
  await generator.generateMockup(
    './design.png',
    './template.png',
    {
      shine: true,
      shineIntensity: 0.4,
      perspective: true,
      perspectiveIntensity: 0.2,
      desaturate: false,
      x: 50,
      y: 50,
      width: 600,
      height: 600
    },
    './outputs/example8-glossy.png'
  );

  console.log('\n✓ All examples completed!');
  console.log('Check the ./outputs folder for generated mockups.');
}

// Run examples if this file is executed directly
if (require.main === module) {
  runExamples().catch(console.error);
}

module.exports = runExamples;
