export interface RectBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface MagnetResult {
  isActive: boolean;
  x: number;
  y: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  service: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Calculates horizontal scroll offset for the dual-row Marquee section.
 * Formula: (scrollY - sectionTop + viewportHeight) * 0.3
 */
export function calculateMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  viewportHeight: number
): number {
  return (scrollY - sectionTop + viewportHeight) * 0.3;
}

/**
 * Returns row 1 (moves right) and row 2 (moves left) translateX pixel values.
 */
export function calculateMarqueeRowTransforms(offset: number): {
  row1X: number;
  row2X: number;
} {
  const shifted = offset - 200;
  return {
    row1X: shifted,
    row2X: -shifted,
  };
}

/**
 * Computes magnetic hover translation relative to element center when cursor is within padding.
 */
export function calculateMagnetTranslation(
  mouseX: number,
  mouseY: number,
  rect: RectBounds,
  padding: number,
  strength: number
): MagnetResult {
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const distX = Math.abs(centerX - mouseX);
  const distY = Math.abs(centerY - mouseY);

  if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
    const safeStrength = strength === 0 ? 1 : strength;
    return {
      isActive: true,
      x: (mouseX - centerX) / safeStrength,
      y: (mouseY - centerY) / safeStrength,
    };
  }

  return {
    isActive: false,
    x: 0,
    y: 0,
  };
}

/**
 * Computes sticky card stacking target scale: 1 - (totalCards - 1 - index) * 0.03
 */
export function calculateCardTargetScale(index: number, totalCards: number): number {
  return 1 - (totalCards - 1 - index) * 0.03;
}

/**
 * Computes sticky card vertical top offset in pixels: index * 28
 */
export function calculateCardTopOffset(index: number): number {
  return index * 28;
}

/**
 * Computes scroll progress [start, end] range for character-by-character opacity animation.
 */
export function calculateCharacterRange(
  charIndex: number,
  totalChars: number
): [number, number] {
  if (totalChars <= 0) {
    return [0, 1];
  }
  const start = charIndex / totalChars;
  const end = (charIndex + 1) / totalChars;
  return [start, end];
}

/**
 * Validates the contact inquiry form without silently falling back on empty fields.
 */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Por favor, informe seu nome.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Por favor, informe seu e-mail.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Por favor, informe um e-mail válido.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Conte um pouco sobre seu projeto (mínimo de 10 caracteres).';
  }

  return errors;
}

export interface EyeGazeOffset {
  x: number;
  y: number;
}

/**
 * Computes smooth, elliptically clamped eye gaze displacement toward a cursor coordinate.
 * Uses tanh saturation so movement accelerates naturally near center and never exits the eye socket.
 */
export function calculateEyeGazeOffset(
  mouseX: number,
  mouseY: number,
  eyeCenterX: number,
  eyeCenterY: number,
  maxOffsetX: number,
  maxOffsetY: number,
  sensitivityRadius = 240
): EyeGazeOffset {
  const dx = mouseX - eyeCenterX;
  const dy = mouseY - eyeCenterY;
  const distance = Math.hypot(dx, dy);

  if (distance === 0 || sensitivityRadius <= 0 || maxOffsetX <= 0 || maxOffsetY <= 0) {
    return { x: 0, y: 0 };
  }

  const magnitude = Math.tanh(distance / sensitivityRadius);
  const unitX = dx / distance;
  const unitY = dy / distance;

  return {
    x: unitX * maxOffsetX * magnitude,
    y: unitY * maxOffsetY * magnitude,
  };
}

/**
 * Builds an encoded mailto: URL pre-filled with the visitor's contact message.
 */
export function buildContactMailtoUrl(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const name = values.name.trim();
  const email = values.email.trim();
  const service = values.service.trim();
  const message = values.message.trim();

  const subject = `Contato pelo Portfólio — ${service} (${name})`;
  const body = [
    `Olá João,`,
    '',
    `Nome: ${name}`,
    `E-mail: ${email}`,
    `Serviço de interesse: ${service}`,
    '',
    'Detalhes do projeto:',
    message,
  ].join('\n');

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}


