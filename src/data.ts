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
    "Java · Spring Boot · Node.js · TypeScript · React · Angular · PostgreSQL · MongoDB · AWS · GitLab CI/CD",
    "SQL Server · Oracle · Postman · curl · AWS CloudWatch · Python · HelpPeople · Salesforce",
  ];
  const jobs = [
    [
      "Freelance",
      t("Desarrollador independiente", "Independent developer"),
      t("Mar 2026 — Actualidad", "Mar 2026 — Present"),
      t(
        "Desarrollo de software con PostgreSQL.",
        "Software development with PostgreSQL.",
      ),
    ],
    [
      "Okorum Technologies",
      t("Ingeniero full stack", "Full-stack engineer"),
      t("Abr 2025 — Abr 2026", "Apr 2025 — Apr 2026"),
      t(
        "Integré facturas XML con registros de salud en JSON. Automaticé la generación de pruebas unitarias con modelos de lenguaje y alcancé más del 80 % de cobertura en módulos críticos.",
        "I integrated XML invoices with JSON healthcare records. I automated unit test generation with language models and reached over 80% coverage in critical modules.",
      ),
      "Node.js · React · Python · MongoDB Atlas · AWS",
    ],
    [
      "EBO Solutions",
      t("Ingeniero de soporte y desarrollo", "Software & support engineer"),
      t("May 2024 — Abr 2025", "May 2024 — Apr 2025"),
      t(
        "Di soporte de tercer nivel a una plataforma logística con más de 30.000 usuarios activos. Investigué fallas de nómina y reportes. La base de conocimiento que construí redujo el tiempo medio de resolución cerca de un 25 %.",
        "I provided Tier 3 support for a logistics platform with over 30,000 active users. I investigated payroll and reporting failures. The knowledge base I built reduced mean time to resolution by about 25%.",
      ),
      "SQL Server · Oracle · Java · GeneXus",
    ],
    [
      "Arkan Group",
      t("Ingeniero de desarrollo", "Software engineer"),
      t("Sep 2023 — May 2024", "Sep 2023 — May 2024"),
      t(
        "Desarrollé microservicios y validé APIs REST durante la migración tecnológica de Banco Unión. Participé desde el análisis hasta el despliegue.",
        "I developed microservices and tested REST APIs during Banco Unión’s technology migration, contributing from analysis through deployment.",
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
        "Diseñé modelos relacionales en Oracle para más de 50.000 referencias de inventario y participé en el rediseño del ERP.",
        "I designed Oracle relational models for over 50,000 inventory items and contributed to the ERP redesign.",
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
        "La automatización redujo el trabajo manual de preparación. En otra parte de mi trabajo en la plataforma, utilicé modelos de lenguaje para generar pruebas unitarias. La cobertura superó el 80 % en módulos críticos.",
        "Automation reduced manual preparation. In a separate testing effort on the platform, I used language models to generate unit tests. Coverage exceeded 80% in critical modules.",
      ),
    },
    {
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
        "En EBO, la plataforma logística nacional atendía a más de 30.000 usuarios activos. En soporte de tercer nivel investigué incidentes que afectaban la nómina y los reportes operativos.",
        "At EBO, the nationwide logistics platform served more than 30,000 active users. In Tier 3 support, I investigated incidents affecting payroll and operational reports.",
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
      job: 2,
      title: t("Reutilizar soluciones de soporte", "Reusing support solutions"),
      flow: [
        t("Incidente", "Incident"),
        t("Documentación", "Documentation"),
        t("Consulta del equipo", "Team lookup"),
      ],
      context: t(
        "Resolver una falla de producción también genera conocimiento que puede servir en el siguiente incidente. En EBO trabajé en cómo conservar ese conocimiento dentro del equipo de soporte.",
        "Resolving a production failure creates knowledge that can help with the next incident. At EBO, I worked on retaining that knowledge within the support team.",
      ),
      action: t(
        "Construí una base de conocimiento interna para documentar incidentes y sus soluciones. Así, el equipo podía consultar investigaciones anteriores al abordar un problema similar.",
        "I built an internal knowledge base to document incidents and their solutions. The team could consult earlier investigations when handling similar problems.",
      ),
      result: t(
        "El tiempo medio de resolución de incidentes (MTTR) se redujo aproximadamente un 25 %. ",
        "Mean time to resolution (MTTR) fell by approximately 25%. ",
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
