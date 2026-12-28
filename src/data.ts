export const base = "https://jkmilop.github.io";
export const links = [
  "https://www.linkedin.com/in/jkmilop/",
  "https://github.com/jkmilop",
];
export const paths = [
  [
    "",
    "desarrollo",
    "soporte",
    "casos/salud",
    "casos/incidentes",
    "casos/banca",
    "casos/documentacion",
  ],
  [
    "en",
    "en/software-engineering",
    "en/technical-support",
    "en/cases/healthcare",
    "en/cases/incidents",
    "en/cases/banking",
    "en/cases/knowledge-base",
  ],
];
export function content(lang: number) {
  const t = (es: string, en: string) => (lang ? en : es);
  const url = (i: number, l = lang) =>
    "/" + (paths[l][i] ? paths[l][i] + "/" : "");
  const roles = [
    t("Desarrollo de software", "Software engineering"),
    t("Soporte técnico", "Technical support"),
  ];
  const intro = [
    t(
      "Construyo servicios y aplicaciones para banca, salud y comercio. Integro datos, valido APIs y participo en despliegues.",
      "I build services and applications for banking, healthcare and retail. I integrate data, test APIs and contribute to deployments.",
    ),
    t(
      "Investigo incidentes de producción, reproduzco fallas y documento soluciones para que el equipo pueda reutilizarlas.",
      "I investigate production incidents, reproduce failures and document fixes so the team can reuse them.",
    ),
  ];
  const skills = [
    "Java · Spring Boot · Node.js · JavaScript · TypeScript · React · Angular · PostgreSQL · MongoDB · AWS · GitLab CI/CD",
    "SQL Server · Oracle · Postman · curl · AWS CloudWatch · Python · HelpPeople · Salesforce",
  ];
  const jobs = [
    [
      "Freelance",
      t("Desarrollador independiente", "Independent developer"),
      t("Mar 2026 — Actualidad", "Mar 2026 — Present"),
      t(
        "Creo portales para gestionar créditos, pagos y recaudos. Conecto aplicaciones mediante APIs y automatizo tareas internas. También añado funciones y corrijo fallas en sistemas en uso.",
        "I build portals for managing loans, payments and collections. I connect applications through APIs and automate internal workflows. I also add features and fix bugs in existing systems.",
      ),
    ],
    [
      "Okorum Technologies",
      t("Ingeniero full stack", "Full-stack engineer"),
      t("Abr 2025 — Abr 2026", "Apr 2025 — Apr 2026"),
      t(
        "En una plataforma de salud integré facturas electrónicas (XML) con registros RIPS (JSON) para la validación regulatoria. Automaticé la limpieza de datos con Python y usé modelos de lenguaje para generar pruebas unitarias.",
        "On a healthcare platform I integrated electronic invoices (XML) with RIPS records (JSON) for regulatory validation. I automated data cleaning with Python and used language models to generate unit tests.",
      ),
      "Node.js · React · Python · MongoDB Atlas · AWS",
    ],
    [
      "EBO Solutions",
      t("Ingeniero de soporte y desarrollo", "Software & support engineer"),
      t("May 2024 — Abr 2025", "May 2024 — Apr 2025"),
      t(
        "Di soporte de tercer nivel a una plataforma logística nacional: investigué fallas de nómina y reportes operativos en SQL Server y Oracle. Documenté cada solución en una base de conocimiento interna.",
        "I provided Tier 3 support for a nationwide logistics platform, investigating payroll and reporting failures in SQL Server and Oracle. I documented each fix in an internal knowledge base.",
      ),
      "SQL Server · Oracle · Java · GeneXus",
    ],
    [
      "Arkan Group",
      t("Ingeniero de desarrollo", "Software engineer"),
      t("Sep 2023 — May 2024", "Sep 2023 — May 2024"),
      t(
        "Participé en la migración tecnológica de Banco Unión: desarrollé microservicios con Java y Spring Boot y validé las APIs REST con Postman. Trabajé con el equipo desde el análisis hasta el despliegue.",
        "I took part in Banco Unión’s technology migration: I developed microservices with Java and Spring Boot and tested the REST APIs with Postman. I worked with the team from analysis through deployment.",
      ),
      "Java · Spring Boot · Postman · GitLab CI/CD",
    ],
    [
      "Solícito Software",
      t("Desarrollador full stack", "Full-stack developer"),
      t("Nov 2022 — Sep 2023", "Nov 2022 — Sep 2023"),
      t(
        "Trabajé con clientes para convertir requisitos comerciales en una solución que sincroniza inventarios en tiempo real.",
        "I worked with clients to turn retail requirements into a real-time inventory synchronization solution.",
      ),
      "React · Redux · Node.js · Firebase · PostgreSQL",
    ],
    [
      "Osorio Network Colombia",
      t(
        "Ingeniero de producto y analista de datos",
        "Product engineer & data analyst",
      ),
      t("Oct 2021 — Jul 2022", "Oct 2021 — Jul 2022"),
      t(
        "Diseñé modelos relacionales en Oracle para gestionar el inventario y participé en el rediseño de los procesos de compras y ventas del ERP.",
        "I designed relational data models in Oracle for inventory management and helped redesign purchasing and sales workflows in the ERP.",
      ),
    ],
    [
      "Teleperformance",
      t(
        "Agente bilingüe de soporte técnico",
        "Bilingual technical support representative",
      ),
      t("Jun 2020 — Oct 2021", "Jun 2020 — Oct 2021"),
      t(
        "Atendí a usuarios de DoorDash en Estados Unidos y Canadá en español e inglés. Gestioné incidentes y escalamientos en Salesforce.",
        "I supported DoorDash users in the US and Canada in English and Spanish, managing incidents and escalations in Salesforce.",
      ),
    ],
  ];
  const cases = [
    {
      teaser: t("Relacionar facturas XML con registros JSON para generar el CUV.", "Connecting XML invoices to JSON records to generate the CUV."),
      job: 1,
      title: t(
        "De la factura al registro de salud",
        "From invoices to healthcare records",
      ),
      flow: [
        "FEV / XML + RIPS / JSON",
        t("Integración de datos", "Data integration"),
        "CUV",
      ],
      context: t(
        "En la plataforma de salud, una factura electrónica (FEV) y los registros individuales de prestación de servicios (RIPS) llegaban en formatos distintos. El flujo regulatorio requería relacionarlos para generar el Código Único de Validación (CUV).",
        "On the healthcare platform, electronic invoices (FEV) and individual healthcare service records (RIPS) came in different formats. The regulatory workflow needed to connect them to generate the unique validation code (CUV).",
      ),
      action: t(
        "Diseñé el flujo que integra la factura en XML con los registros en JSON. También automaticé tareas de limpieza y normalización para conjuntos grandes de datos regulatorios con Python y Node.js.",
        "I designed the pipeline integrating XML invoices with JSON records. I also automated cleaning and normalization of large regulatory datasets with Python and Node.js.",
      ),
      result: t(
        "El flujo permitió preparar los datos regulatorios e integrar la información de facturación y atención en salud para generar el CUV.",
        "The pipeline prepared regulatory data and brought together billing and healthcare records for CUV generation.",
      ),
    },
    {
      teaser: t("Separar lo que pude reproducir de lo que seguía siendo hipótesis antes de escalar.", "Separating what I could reproduce from what was still a hypothesis before escalating."),
      job: 2,
      title: t(
        "Investigar fallas de nómina y reportes",
        "Investigating payroll and reporting failures",
      ),
      flow: [
        t("Registros", "Logs"),
        t("Reproducción", "Reproduction"),
        t("Resolución o escalamiento", "Fix or escalation"),
      ],
      context: t(
        "Como parte del soporte de tercer nivel en EBO, investigué incidentes de nómina y reportes operativos en una plataforma logística nacional.",
        "At EBO, I investigated payroll and reporting incidents as part of Tier 3 support for a nationwide logistics platform.",
      ),
      action: t(
        "Contrasté registros de aplicación y base de datos para rastrear fallas. Reproduje los problemas y analicé su causa en SQL Server y Oracle. Cuando el cambio correspondía a desarrollo, entregué los hallazgos y la causa probable al equipo.",
        "I traced failures across application and database logs. I reproduced issues and investigated root causes in SQL Server and Oracle. When a change belonged with development, I handed off my findings and the likely cause.",
      ),
      result: t(
        "Resolví incidentes críticos y refactoricé consultas y lógica de negocio para mejorar la confiabilidad de los datos. Para los casos escalados, distinguí lo que podía reproducir de lo que todavía era una hipótesis.",
        "I resolved critical incidents and refactored queries and business logic to improve data reliability. In escalations, I distinguished reproducible behavior from a suspected cause.",
      ),
    },
    {
      teaser: t("Servicios REST y suites de Postman para validar cada API durante la migración.", "REST services and Postman suites to validate each API during the migration."),
      job: 3,
      title: t(
        "Validar servicios en una migración bancaria",
        "Validating services during a banking migration",
      ),
      flow: [
        t("Microservicios", "Microservices"),
        "REST / Postman",
        "GitLab CI/CD",
      ],
      context: t(
        "En Arkan Group participé en la migración tecnológica de Banco Unión. La integridad de la información era un requisito del trabajo en este entorno financiero regulado.",
        "At Arkan Group, I contributed to Banco Unión’s technology migration. Data integrity was a requirement in this regulated financial environment.",
      ),
      action: t(
        "Desarrollé microservicios con Java y Spring Boot. Implementé servicios REST y preparé conjuntos de pruebas en Postman para validar las APIs durante la migración.",
        "I developed microservices with Java and Spring Boot. I implemented REST services and built Postman test suites to validate APIs throughout the migration.",
      ),
      result: t(
        "Mi aporte incluyó tanto la implementación como las pruebas de los servicios. Colaboré con el equipo desde el análisis hasta los despliegues con GitLab CI/CD.",
        "My contribution covered both service implementation and testing. I worked with the team from initial analysis through deployments with GitLab CI/CD.",
      ),
    },
    {
      teaser: t("Documentar cada diagnóstico para no investigar dos veces la misma falla.", "Documenting each diagnosis so the same failure is not investigated twice."),
      job: 2,
      title: t("Reutilizar soluciones de soporte", "Reusing support solutions"),
      flow: [
        t("Incidente", "Incident"),
        t("Documentación", "Documentation"),
        t("Consulta del equipo", "Team lookup"),
      ],
      context: t(
        "En EBO quería que el equipo de soporte pudiera aprovechar lo aprendido al resolver incidentes de producción recurrentes.",
        "At EBO, I wanted the support team to reuse what we learned from recurring production incidents.",
      ),
      action: t(
        "Construí una base de conocimiento interna en EBO para documentar los diagnósticos y las soluciones de los incidentes.",
        "I built an internal knowledge base at EBO to document incident diagnoses and solutions.",
      ),
      result: t(
        "Ante una falla similar, el equipo podía consultar qué se había investigado y qué solución había funcionado.",
        "When a similar issue came up, the team could look up what had been investigated and which fix had worked.",
      ),
    },
  ];
  return { t, url, roles, intro, skills, jobs, cases };
}

const sites: Record<string, string[][]> = {
  "Okorum Technologies": [["Okorum", "https://www.okorum.com/"], ["RIPS Link", "https://ripslink.app/"]],
  "EBO Solutions": [["EBO Solutions", "https://ebosolutions.vercel.app/"], ["Eficacia", "https://eficacia.com.co/"]],
  "Arkan Group": [["Arkan Group", "https://www.arkangroupco.com/"], ["Banco Unión", "https://www.bancounion.com/"]],
  "Solícito Software": [["El Príncipe", "https://test-el-principe.web.app/"]],
  "Osorio Network Colombia": [["Osorio Repuestos", "https://osoriorepuestos.com/"]],
  "Teleperformance": [["Teleperformance", "https://www.tp.com/"], ["DoorDash", "https://www.doordash.com/"]],
};
export function jobSites(company: string) {
  return sites[company] ?? [];
}
