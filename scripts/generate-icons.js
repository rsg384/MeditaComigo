const fs = require('fs');
const path = require('path');

// Função para criar um ícone simples em base64
function createIconBase64(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  // Fundo verde
  ctx.fillStyle = '#87A96B';
  ctx.fillRect(0, 0, size, size);
  
  // Coração branco
  ctx.fillStyle = 'white';
  const heartSize = size * 0.3;
  const heartX = size * 0.5;
  const heartY = size * 0.4;
  
  // Desenhar coração simples
  ctx.beginPath();
  ctx.moveTo(heartX, heartY + heartSize * 0.3);
  ctx.bezierCurveTo(
    heartX, heartY - heartSize * 0.3,
    heartX - heartSize * 0.5, heartY - heartSize * 0.3,
    heartX - heartSize * 0.5, heartY + heartSize * 0.1
  );
  ctx.bezierCurveTo(
    heartX - heartSize * 0.5, heartY + heartSize * 0.6,
    heartX, heartY + heartSize * 0.8,
    heartX, heartY + heartSize * 0.8
  );
  ctx.bezierCurveTo(
    heartX, heartY + heartSize * 0.8,
    heartX + heartSize * 0.5, heartY + heartSize * 0.6,
    heartX + heartSize * 0.5, heartY + heartSize * 0.1
  );
  ctx.bezierCurveTo(
    heartX + heartSize * 0.5, heartY - heartSize * 0.3,
    heartX, heartY - heartSize * 0.3,
    heartX, heartY + heartSize * 0.3
  );
  ctx.fill();
  
  return canvas.toDataURL('image/png');
}

// Criar ícones simples em SVG
const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

sizes.forEach(size => {
  const svg = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" rx="${size * 0.25}" fill="#87A96B"/>
    <path d="M${size * 0.5} ${size * 0.3}c-${size * 0.1}-${size * 0.1}-${size * 0.25}-${size * 0.1}-${size * 0.35} 0c-${size * 0.1} ${size * 0.1}-${size * 0.1} ${size * 0.25} 0 ${size * 0.35l${size * 0.35} ${size * 0.35} ${size * 0.35}-${size * 0.35}c${size * 0.1}-${size * 0.1} ${size * 0.1}-${size * 0.25} 0-${size * 0.35c-${size * 0.1}-${size * 0.1}-${size * 0.25}-${size * 0.1}-${size * 0.35} 0z" fill="white"/>
    <circle cx="${size * 0.3}" cy="${size * 0.3}" r="${size * 0.08}" fill="white" opacity="0.7"/>
    <circle cx="${size * 0.7}" cy="${size * 0.3}" r="${size * 0.08}" fill="white" opacity="0.7"/>
  </svg>`;
  
  const filePath = path.join(__dirname, '..', 'public', 'icons', `icon-${size}x${size}.svg`);
  fs.writeFileSync(filePath, svg);
  console.log(`Criado: icon-${size}x${size}.svg`);
});

console.log('Ícones SVG criados com sucesso!'); 