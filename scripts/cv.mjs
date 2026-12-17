import {jobSites} from "../src/data.ts";
import { content, links } from "../src/data.ts";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
const font = (family) =>
  readFileSync(
    "node_modules/@fontsource-variable/source-" +
      family +
      "/files/source-" +
      family +
      "-latin-wght-normal.woff2",
  ).toString("base64");
const browser = await chromium.launch();
for (const lang of [0, 1])
  for (const i of [0, 1]) {
    const { t, intro, roles, skills, jobs } = content(lang);
    const title = i
      ? t("Ingeniero de soporte técnico", "Technical Support Engineer")
      : t("Ingeniero de desarrollo de software", "Software Engineer");
    const page = await browser.newPage();
    const order = i ? [2, 6, 0, 1, 3, 4, 5] : [0, 1, 3, 4, 5, 2, 6];
    const label = t("es", "en");
    const html = `<!doctype html><html lang="${label}"><title>Juan Camilo Peña · ${title}</title><style>
@font-face{font-family:s;src:url(data:font/woff2;base64,${font("sans-3")})} @font-face{font-family:r;src:url(data:font/woff2;base64,${font("serif-4")})}
@page{size:A4;margin:0}body{margin:14mm 17mm;color:#202b26;font:11pt/1.28 s}h1{font:26pt r;margin:0}h2,a,strong{color:#125645}h2{font-size:11pt;letter-spacing:1px;text-transform:uppercase;border-bottom:1px solid #abc1b8;margin:13pt 0 5pt;padding-bottom:3pt}p{margin:3pt 0}section{margin-top:7pt}span{float:right;color:#41544b;font-size:10pt}header{font-size:14pt;color:#125645}a{font-size:10pt}
</style><h1>Juan Camilo Peña</h1><header>${title}</header><p>Cali, Colombia · <a href="${links[0]}">linkedin.com/in/jkmilop</a> · <a href="${links[1]}">github.com/jkmilop</a></p>
<p>${intro[i]}</p><h2>${roles[i]}</h2>${skills[i]}
${order.map((j, k) => `${k === 0 ? "<h2>" + t("Experiencia relevante", "Relevant experience") + "</h2>" : k === (i ? 2 : 5) ? "<h2>" + t("Experiencia complementaria", "Additional experience") + "</h2>" : ""}<section><span>${jobs[j][2]}</span><strong>${jobs[j][0]}</strong> · ${jobs[j][1]}<p>${jobs[j][3]}</p>${jobSites(jobs[j][0]).map(([name, href]) => `<a href="${href}">${name}</a>`).join(" · ")}</section>`).join("")}
<h2>${t("Formación e idiomas", "Education and languages")}</h2>
${t("Ingeniería de Sistemas y Computación", "B.Sc. in Systems and Computer Engineering")} · Universidad de San Buenaventura Cali · 2025<br>Full-Stack Java · Sophos Academy · 2023<br>${t("Español e inglés", "Spanish and English")} · EF SET C2 (77/100) · TOEFL iBT 92/120</html>`;
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({
      path: "public/cv/" + label + "-" + (i + 1) + ".pdf",
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    await page.close();
  }
await browser.close();
