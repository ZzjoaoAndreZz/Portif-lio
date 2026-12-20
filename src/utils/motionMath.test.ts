import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateMarqueeOffset,
  calculateMarqueeRowTransforms,
  calculateMagnetTranslation,
  calculateCardTargetScale,
  calculateCardTopOffset,
  calculateCharacterRange,
  validateContactForm,
  calculateEyeGazeOffset,
  buildContactMailtoUrl,
} from './motionMath';
import {
  HERO_PORTRAIT_URL,
  MARQUEE_IMAGES,
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  SERVICES,
  SKILLS,
  PROJECTS,
  CONTACT_INFO,
} from '../data/portfolioData';

test('marquee offset and opposing row transforms compute accurately', () => {
  const offset = calculateMarqueeOffset(1000, 900, 900);
  assert.equal(offset, 300);

  const transforms = calculateMarqueeRowTransforms(offset);
  assert.equal(transforms.row1X, 100);
  assert.equal(transforms.row2X, -100);
});

test('magnet translation activates inside padding and resets outside', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  // center is (200, 200)
  const inside = calculateMagnetTranslation(260, 170, rect, 150, 3);
  assert.equal(inside.isActive, true);
  assert.equal(inside.x, 20);
  assert.equal(inside.y, -10);

  const outside = calculateMagnetTranslation(500, 500, rect, 150, 3);
  assert.equal(outside.isActive, false);
  assert.equal(outside.x, 0);
  assert.equal(outside.y, 0);
});

test('sticky project card target scale and vertical offset follow specification', () => {
  assert.equal(calculateCardTargetScale(0, 3), 0.94);
  assert.equal(calculateCardTargetScale(1, 3), 0.97);
  assert.equal(calculateCardTargetScale(2, 3), 1);

  assert.equal(calculateCardTopOffset(0), 0);
  assert.equal(calculateCardTopOffset(1), 28);
  assert.equal(calculateCardTopOffset(2), 56);
});

test('character range covers [0, 1] monotonically without overlap', () => {
  const first = calculateCharacterRange(0, 10);
  const last = calculateCharacterRange(9, 10);
  assert.deepEqual(first, [0, 0.1]);
  assert.deepEqual(last, [0.9, 1]);
});

test('portfolio data counts and portrait asset match specification', () => {
  assert.equal(
    HERO_PORTRAIT_URL,
    '/assets/aistudio/Gemini_Generated_Image_98b0c307832ed04f_c8b7ee56.jpeg'
  );
  assert.equal(MARQUEE_IMAGES.length, 21);
  assert.equal(MARQUEE_ROW_1.length, 11);
  assert.equal(MARQUEE_ROW_2.length, 10);
  assert.ok(MARQUEE_IMAGES.includes('/assets/aistudio/image_566eea80.png'));
  assert.ok(MARQUEE_IMAGES.includes('/assets/aistudio/image_23902c84.png'));
  assert.equal(SERVICES.length, 6);
  assert.equal(SKILLS.length, 12);
  assert.equal(PROJECTS.length, 2);
  assert.equal(PROJECTS[0].liveUrl, 'https://painel-unifei-2026.web.app/');
  assert.equal(PROJECTS[1].liveUrl, 'https://autom-studio-web.web.app/');
  assert.equal(CONTACT_INFO.email, 'joaoandre.fp@gmail.com');
});

test('contact form validation rejects empty/invalid inputs and accepts valid data', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    service: '3D Modeling',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Alex',
    email: 'not-an-email',
    service: 'Rendering',
    message: 'Looking for photorealistic product renders.',
  });
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.message, undefined);

  const validErrors = validateContactForm({
    name: 'Alex',
    email: 'alex@studio.com',
    service: '3D Modeling',
    message: 'Looking for a bespoke 3D launch campaign for Q3.',
  });
  assert.deepEqual(validErrors, {});
});

test('eye gaze offset tracks cursor direction and clamps strictly within ellipse', () => {
  const centered = calculateEyeGazeOffset(500, 400, 500, 400, 30, 18);
  assert.deepEqual(centered, { x: 0, y: 0 });

  const lookRight = calculateEyeGazeOffset(900, 400, 500, 400, 30, 18, 240);
  assert.ok(lookRight.x > 20 && lookRight.x <= 30);
  assert.equal(lookRight.y, 0);

  const lookTopLeft = calculateEyeGazeOffset(0, 0, 500, 400, 30, 18, 240);
  assert.ok(lookTopLeft.x < 0 && lookTopLeft.y < 0);
  const norm =
    (lookTopLeft.x / 30) ** 2 + (lookTopLeft.y / 18) ** 2;
  assert.ok(norm <= 1.000001);

  const farDiagonal = calculateEyeGazeOffset(50000, 50000, 500, 400, 30, 18, 240);
  const farNorm =
    (farDiagonal.x / 30) ** 2 + (farDiagonal.y / 18) ** 2;
  assert.ok(farNorm <= 1.000001 && farNorm > 0.99);
});

test('buildContactMailtoUrl encodes recipient, subject, and message cleanly', () => {
  const url = buildContactMailtoUrl('joaoandre.fp@gmail.com', {
    name: 'Maria Silva',
    email: 'maria@empresa.com.br',
    service: 'Automação com IA',
    message: 'Preciso automatizar o atendimento no WhatsApp.',
  });

  assert.ok(url.startsWith('mailto:joaoandre.fp@gmail.com?subject='));
  assert.ok(url.includes('&body='));
  const decoded = decodeURIComponent(url);
  assert.ok(decoded.includes('Automação com IA'));
  assert.ok(decoded.includes('Maria Silva'));
  assert.ok(decoded.includes('maria@empresa.com.br'));
  assert.ok(decoded.includes('Preciso automatizar o atendimento no WhatsApp.'));
});


