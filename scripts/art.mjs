import sharp from "sharp";
const card = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#fafaf7"/>
<g text-anchor="middle" fill="#125645">
<text x="600" y="218" font-family="sans-serif" font-size="42">Juan Peña</text>
<text x="600" y="354" font-family="serif" font-size="88">Desarrollo de software</text>
<text x="600" y="445" font-family="sans-serif" font-size="34">Freelance Software Developer</text>
</g></svg>`;
await sharp(Buffer.from(card)).png().toFile("public/juan-pena.png");
