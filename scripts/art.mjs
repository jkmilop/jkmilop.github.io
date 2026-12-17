import sharp from "sharp";
const paper = "#fafaf7";
let svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1200" viewBox="0 0 600 400"><defs><pattern id="grid" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".75" fill="#8da99d"/></pattern></defs><rect x="24" y="26" width="551" height="337" fill="url(#grid)"/><circle cx="399" cy="110" r="57" fill="#e99461"/>';
let seed = 27;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
for (const [x, y, s] of [
  [227, 84, 1],
  [264, 66, 0.65],
  [252, 99, 0.52],
  [481, 58, 0.6],
]) {
  svg +=
    '<path d="M-14 -4Q-5 -4 0 2Q7 -5 16 -6Q6 -2 0 6Q-6 0 -14 -4" transform="translate(' +
    x +
    " " +
    y +
    ") scale(" +
    s +
    ')" fill="#174c41"/>';
}
const layers = [
  [
    213, 204, 182, 160, 168, 139, 114, 136, 158, 183, 162, 136, 152, 121, 101,
    125,
  ],
  [
    209, 187, 164, 178, 198, 183, 168, 183, 211, 195, 174, 154, 172, 149, 136,
    126,
  ],
  [
    160, 171, 196, 210, 199, 214, 225, 240, 232, 226, 209, 194, 196, 174, 162,
    154,
  ],
  [
    210, 226, 228, 251, 261, 252, 267, 278, 253, 241, 219, 224, 207, 187, 191,
    186,
  ],
  [
    237, 249, 263, 270, 287, 295, 298, 287, 283, 266, 258, 250, 234, 225, 224,
    211,
  ],
  [
    263, 278, 286, 294, 303, 319, 329, 322, 314, 311, 299, 280, 266, 268, 246,
    243,
  ],
];
for (let j = 0; j < layers.length; j++) {
  const pts = layers[j],
    color = ["#85ada2", "#609787", "#367c6a", "#126553", "#115342", "#0c4235"][
      j
    ];
  let path = "",
    lines = "";
  for (let x = 0; x <= 600; x += 0.75) {
    let n = Math.min(14, Math.floor(x / 40)),
      f = x / 40 - n;
    let y =
      pts[n] * (1 - f) +
      pts[n + 1] * f +
      2 * Math.sin(x / 5 + j) +
      Math.sin(x / 1.9) +
      rand() * 3;
    let h = 362 - y;
    path += (x ? "L" : "M") + x + " " + y.toFixed(1);
    if (x % 1.5 === 0)
      lines +=
        "M" +
        x +
        " " +
        y.toFixed(1) +
        "q" +
        (j % 2 ? "-17" : "17") +
        " 20 " +
        (j % 2 ? "-34" : "34") +
        " " +
        h.toFixed(1);
  }
  svg +=
    '<path d="' +
    path +
    'V365H0Z" fill="' +
    paper +
    '"/><path d="' +
    lines +
    '" stroke="' +
    color +
    '" stroke-width="' +
    (0.54 + j * 0.135) +
    '" fill="none"/>';
}
svg +=
  '<path fill="' +
  paper +
  '" fill-rule="evenodd" d="M0 0H600V400H0Z M10 0H590V352H10Z"/></svg>';
await sharp(Buffer.from(svg))
  .resize(1500)
  .webp({ quality: 94 })
  .toFile("public/andes.webp");
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: paper },
})
  .composite([
    {
      input: await sharp("public/andes.webp").resize(630).png().toBuffer(),
      left: 550,
      top: 90,
    },
    {
      input: Buffer.from(
        '<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><g fill="#154e41" font-family="serif" font-size="76"><text x="60" y="245">Juan Camilo</text><text x="60" y="329">Peña</text><text x="60" y="415" font-size="26" font-family="sans-serif">Software Engineering</text><text x="60" y="453" font-size="26" font-family="sans-serif">Technical Support</text></g></svg>',
      ),
    },
  ])
  .png()
  .toFile("public/social.png");
await sharp(Buffer.from(svg))
  .resize(600)
  .webp({ quality: 76 })
  .toFile("public/montana.webp");
