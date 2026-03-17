#!/usr/bin/env node
const { createCanvas } = require('canvas');
const fs = require('fs');

function makeIcon(size, path) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  // Background
  ctx.fillStyle = '#0b0f1a';
  ctx.fillRect(0, 0, size, size);
  // Orange circle
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.arc(size/2, size/2, size*0.42, 0, Math.PI*2);
  ctx.fill();
  // Wrench emoji text
  ctx.fillStyle = '#fff';
  ctx.font = `bold ${size*0.45}px serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🔧', size/2, size/2);
  fs.writeFileSync(path, canvas.toBuffer('image/png'));
  console.log('Created', path);
}

try {
  makeIcon(192, '/home/claude/fixr-pwa/icon-192.png');
  makeIcon(512, '/home/claude/fixr-pwa/icon-512.png');
} catch(e) {
  console.log('Canvas not available, creating placeholder icons');
  // Create minimal valid PNG (1x1 orange pixel) as fallback
  const png1x1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  fs.writeFileSync('/home/claude/fixr-pwa/icon-192.png', png1x1);
  fs.writeFileSync('/home/claude/fixr-pwa/icon-512.png', png1x1);
}
