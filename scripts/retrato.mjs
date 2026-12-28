// Genera public/retrato.webp a partir del original privado (.referencias/, fuera de Git).
import sharp from "sharp";
await sharp(".referencias/juan-profesional.jpg")
  .rotate() // respeta la orientación EXIF
  .webp({ quality: 84, effort: 6 }) // sin metadatos: sharp los elimina por defecto
  .toFile("public/retrato.webp");
