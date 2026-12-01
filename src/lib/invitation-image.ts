import { imageSlots, wedding } from '@/data/wedding';

export const invitationImageName = `${wedding.groom}与${wedding.bride}的婚礼邀请-${wedding.date.replaceAll('.', '-')}.png`;
export const invitationImageSize = { width: 1080, height: 2160 };

function loadPhoto(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Invitation portrait could not be loaded'));
    image.src = src;
  });
}

function archRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  topRadius: number,
  bottomRadius: number,
) {
  const tr = Math.min(topRadius, w / 2, h / 2);
  const br = Math.min(bottomRadius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + tr, y);
  ctx.lineTo(x + w - tr, y);
  ctx.arcTo(x + w, y, x + w, y + tr, tr);
  ctx.lineTo(x + w, y + h - br);
  ctx.arcTo(x + w, y + h, x + w - br, y + h, br);
  ctx.lineTo(x + br, y + h);
  ctx.arcTo(x, y + h, x, y + h - br, br);
  ctx.lineTo(x, y + tr);
  ctx.arcTo(x, y, x + tr, y, tr);
  ctx.closePath();
}

function drawSatinRibbon(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(1.38, 1.38);

  // Flowing ribbon tails
  ctx.strokeStyle = '#dca0b4';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-12, 4);
  ctx.bezierCurveTo(-28, 17, -50, 21, -74, 16);
  ctx.moveTo(12, 4);
  ctx.bezierCurveTo(28, 17, 50, 21, 74, 16);
  ctx.stroke();

  const loopGrad = ctx.createLinearGradient(-46, -18, 46, 12);
  loopGrad.addColorStop(0, '#ffe1eb');
  loopGrad.addColorStop(1, '#f1a5bf');

  ctx.fillStyle = loopGrad;
  ctx.strokeStyle = '#9e445c';
  ctx.lineWidth = 2;

  // Left bow loop
  ctx.beginPath();
  ctx.moveTo(-6, -1);
  ctx.bezierCurveTo(-24, -19, -48, -16, -47, -2);
  ctx.bezierCurveTo(-46, 11, -22, 10, -6, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Right bow loop
  ctx.beginPath();
  ctx.moveTo(6, -1);
  ctx.bezierCurveTo(24, -19, 48, -16, 47, -2);
  ctx.bezierCurveTo(46, 11, 22, 10, 6, 2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Highlights
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-37, -6);
  ctx.bezierCurveTo(-31, -10, -22, -9, -16, -4);
  ctx.moveTo(37, -6);
  ctx.bezierCurveTo(31, -10, 22, -9, 16, -4);
  ctx.stroke();

  // Center knot
  ctx.fillStyle = '#ed98b4';
  ctx.strokeStyle = '#9e445c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0.5, 8, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawKeepsakeStamp(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(0.16);
  ctx.globalAlpha = 0.72;

  ctx.strokeStyle = '#cf8fa4';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 58, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, 0, 51.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.setLineDash([3.8, 3.8]);
  ctx.beginPath();
  ctx.arc(0, 0, 43, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#b4657d';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '10px Georgia';
  ctx.fillText('W I T H   L O V E', 0, -25);
  ctx.font = '38px "Letter Hand"';
  ctx.fillText('囍', 0, 2);
  ctx.font = '10px Georgia';
  ctx.fillText(wedding.date, 0, 28);

  ctx.restore();
}

/** A romantic arch-framed stationery invitation card matching the site's gentle blush palette. */
export async function createInvitationImage(): Promise<File> {
  const [photo] = await Promise.all([
    loadPhoto(imageSlots.portrait.src),
    document.fonts.load('92px "Letter Hand"'),
    document.fonts.load('34px "Letter Serif"'),
  ]);
  const canvas = document.createElement('canvas');
  canvas.width = invitationImageSize.width;
  canvas.height = invitationImageSize.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is unavailable');

  const wine = '#8e293c';
  const red = '#a72f3c';
  const ink = '#352229';
  const mutedInk = '#7f616b';

  // Soft blush-ivory stationery paper gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 1080, 2160);
  bgGrad.addColorStop(0, '#fffcfd');
  bgGrad.addColorStop(0.52, '#fdf6f8');
  bgGrad.addColorStop(1, '#faedf2');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top warm rose glow
  const topGlow = ctx.createRadialGradient(540, 140, 20, 540, 180, 560);
  topGlow.addColorStop(0, 'rgba(244, 196, 212, 0.24)');
  topGlow.addColorStop(1, 'rgba(244, 196, 212, 0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, 1080, 760);

  // Fine repeatable paper fiber grain outside the photo mat
  let seed = 31;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 52000; i++) {
    ctx.fillStyle = `rgba(148, 92, 108, ${random() * 0.036})`;
    ctx.fillRect(random() * 1080, random() * 2160, 1.2, 1.2);
  }

  // Double rounded stationery frame echoing OpeningEntrance & RsvpCard
  archRectPath(ctx, 32, 32, 1016, 2096, 38, 38);
  ctx.strokeStyle = '#ead0d9';
  ctx.lineWidth = 2;
  ctx.stroke();

  archRectPath(ctx, 50, 50, 980, 2060, 26, 26);
  ctx.strokeStyle = '#f1dbe3';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const text = (
    value: string,
    x: number,
    y: number,
    font: string,
    color = ink,
    align: CanvasTextAlign = 'left',
    maxWidth?: number,
  ) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    if (maxWidth) ctx.fillText(value, x, y, maxWidth);
    else ctx.fillText(value, x, y);
  };

  // Header composition
  drawSatinRibbon(ctx, 540, 112);
  text('A   L E T T E R   O F   L O V E', 540, 174, '15px Georgia', '#b6798a', 'center');
  text('我们的婚礼', 540, 272, '90px "Letter Hand"', wine, 'center');

  // Couple names flanked by fine ornamental hairlines
  ctx.strokeStyle = '#e4c5d0';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(226, 330);
  ctx.lineTo(326, 330);
  ctx.moveTo(754, 330);
  ctx.lineTo(854, 330);
  ctx.stroke();

  text(wedding.groom, 506, 341, '31px "Letter Serif"', ink, 'right', 200);
  text('&', 540, 340, 'italic 28px Georgia', '#c27387', 'center');
  text(wedding.bride, 574, 341, '31px "Letter Serif"', ink, 'left', 200);

  // Soft-arch white cotton photo mat aligned with footer margins (x = 92 .. 988, width = 896)
  const matX = 92;
  const matY = 396;
  const matW = 896;
  const matH = 1136;
  const matPad = 24;

  ctx.save();
  ctx.shadowColor = 'rgba(116, 40, 58, 0.12)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 18;
  archRectPath(ctx, matX, matY, matW, matH, 260, 22);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  archRectPath(ctx, matX, matY, matW, matH, 260, 22);
  ctx.strokeStyle = '#ecd3dc';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Inner arch photo window: frames wooden floral arch + sunset + veil while trimming heavy dark bottom steps
  const imgX = matX + matPad;
  const imgY = matY + matPad;
  const imgW = matW - matPad * 2;
  const imgH = matH - matPad * 2;

  ctx.save();
  archRectPath(ctx, imgX, imgY, imgW, imgH, 238, 12);
  ctx.clip();

  const targetRatio = imgW / imgH;
  const cropW = photo.naturalWidth * 0.94;
  const cropH = Math.min(photo.naturalHeight, cropW / targetRatio);
  const cropX = (photo.naturalWidth - cropW) * 0.5;
  const maxCropY = Math.max(0, photo.naturalHeight - cropH);
  const cropY = Math.min(maxCropY, photo.naturalHeight * 0.042);

  ctx.drawImage(photo, cropX, cropY, cropW, cropH, imgX, imgY, imgW, imgH);

  // Whisper-soft warm blush veil at top sky & bottom mist to soften dark foreground shadows
  const topWash = ctx.createLinearGradient(0, imgY, 0, imgY + 240);
  topWash.addColorStop(0, 'rgba(255, 236, 242, 0.18)');
  topWash.addColorStop(1, 'rgba(255, 236, 242, 0)');
  ctx.fillStyle = topWash;
  ctx.fillRect(imgX, imgY, imgW, 240);

  const bottomWash = ctx.createLinearGradient(0, imgY + imgH - 150, 0, imgY + imgH);
  bottomWash.addColorStop(0, 'rgba(255, 244, 247, 0)');
  bottomWash.addColorStop(1, 'rgba(255, 246, 248, 0.22)');
  ctx.fillStyle = bottomWash;
  ctx.fillRect(imgX, imgY + imgH - 150, imgW, 150);

  ctx.restore();

  // Crisp inner bevel hairline around photo edge
  archRectPath(ctx, imgX, imgY, imgW, imgH, 238, 12);
  ctx.strokeStyle = 'rgba(226, 196, 206, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Footer editorial section strictly aligned to matX (92) .. matX + matW (988)
  const leftX = matX + 6;
  const rightX = matX + matW - 6;
  const footerTop = matY + matH + 74;

  text('诚挚敬邀', leftX, footerTop, '32px "Letter Serif"', wine, 'left');
  text('W E D D I N G   I N V I T A T I O N', rightX, footerTop - 4, '15px Georgia', '#b67b8b', 'right');

  ctx.strokeStyle = '#e8cdd7';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(leftX, footerTop + 26);
  ctx.lineTo(rightX, footerTop + 26);
  ctx.stroke();

  // Left column: warm poetic invitation lines
  const bodyY = footerTop + 92;
  text('诚挚邀请您参加', leftX, bodyY, '26px "Letter Serif"', mutedInk);
  text('我们的婚礼', leftX, bodyY + 48, '26px "Letter Serif"', mutedInk);
  text('与我们共同见证', leftX, bodyY + 116, '26px "Letter Serif"', mutedInk);
  text('并分享我们的幸福时刻', leftX, bodyY + 164, '26px "Letter Serif"', mutedInk);

  // Balanced double happiness postmark seal in open center space
  drawKeepsakeStamp(ctx, 496, bodyY + 96);

  // Right column: clear date, lunar, time & venue
  text(wedding.dateLong, rightX, bodyY - 2, '32px "Letter Serif"', ink, 'right', 480);
  text(`${wedding.lunar} · ${wedding.day}`, rightX, bodyY + 48, '24px "Letter Serif"', mutedInk, 'right');
  text(`${wedding.welcome} 到场 · ${wedding.ceremony} 仪式`, rightX, bodyY + 98, '24px "Letter Serif"', red, 'right');
  text(wedding.venue, rightX, bodyY + 162, '29px "Letter Serif"', ink, 'right', 490);
  text(wedding.room, rightX, bodyY + 208, '26px "Letter Serif"', wine, 'right');

  // Bottom signature
  text('W I T H   L O V E   &   A   L I T T L E   B O W', 540, 2048, '15px Georgia', '#be93a0', 'center');

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((image) => (image ? resolve(image) : reject(new Error('Image export failed'))), 'image/png');
  });
  return new File([blob], invitationImageName, { type: 'image/png' });
}
