import QRCode from 'qrcode';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const url = 'https://kingz-wingz.vercel.app/';
const outputPath = join(__dirname, 'public', 'qr-code.png');

QRCode.toFile(outputPath, url, {
  color: {
    dark: '#000000',  // Black
    light: '#FFFFFF'  // White
  },
  width: 500,
  margin: 2,
  errorCorrectionLevel: 'H'
}, function (err) {
  if (err) {
    console.error('Error generating QR code:', err);
    process.exit(1);
  }
  console.log('QR code generated successfully at:', outputPath);
});

