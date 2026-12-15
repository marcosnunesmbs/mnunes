// assets/js/experience.js
export const experience = [
    {
        title: "Systems Solutions Architect",
        company: "Capgemini Brasil · allocated at Banco do Brasil · Brasília",
        date: "Aug 2020 – Present",
        current: true,
        roles: "<strong>Systems Solutions Architect</strong> since Feb 2023 · <strong>Digital Solutions Consultant</strong> Aug 2020 – Feb 2023",
        summary: "Architect and tech lead for Banco do Brasil's public <strong>Portal</strong>, corporate <strong>Blog</strong> and <strong>Press Portal</strong>, with publishing tools delivered mainly to the CRM area.",
        bullets: [
            "Define the solution architecture, standards and technical direction for the three channels, and lead their maintenance and evolution.",
            "Designed a decoupled publishing architecture: WordPress as an internal CMS, static generation and delivery through AWS S3 and Nginx, keeping the CMS off public access.",
            "Lead the move to the bank's cloud architecture: Docker containers, Kubernetes CronJobs and object storage replacing shared volumes.",
            "Build internal tools and APIs with Node.js, NestJS, TypeScript and Python; bring AI into the workflow with MCP servers secured by OAuth 2.1 and Microsoft Entra ID.",
            "Run delivery with Git/GitFlow, CI/CD and agile practices; automate processes and analyze data with Python."
        ],
        tags: ["NestJS", "TypeScript", "Python", "MCP", "Docker", "Kubernetes", "AWS S3", "Nginx", "WordPress"]
    },
    {
        title: "CEO & Full Stack Developer",
        company: "Dot Comma Desenvolvimento e Design · Brasília",
        date: "Jan 2018 – Sep 2020",
        bullets: [
            "Ran a small software studio delivering web and mobile projects for clients.",
            "Laravel and CakePHP systems and APIs; Quasar/Vue.js and Cordova front ends; Flutter mobile apps; WordPress sites, themes and plugins."
        ]
    },
    {
        title: "Full Stack Consultant",
        company: "Thriade Consultoria · Remote, freelance",
        date: "Jun 2017 – 2020",
        bullets: [
            "ERP and point-of-sale front ends with Vue.js and Node.js; Laravel web services; Zend Framework 2 ERP maintenance."
        ]
    },
    {
        title: "Web Systems Analyst",
        company: "UniCIT Corporate University (Central IT) · Brasília",
        date: "Jul 2016 – Jun 2017",
        bullets: [
            "Built an internal management system (PHP, jQuery, LDAP) covering finance, exam scheduling, leads, surveys and reports.",
            "Supported the Saba Cloud e-learning platform; produced training content in Adobe Captivate."
        ]
    },
    {
        title: "Earlier experience",
        company: "",
        date: "2012 – 2015",
        bullets: [
            "<strong>Webmaster & Digital Marketing</strong>, Infinibeauty online congress (2015): landing pages, email marketing, paid social, webinars.",
            "<strong>Web Developer</strong>, Santo Click / Grupo 4S (2013): WordPress commercial sites.",
            "<strong>Intern</strong>, TJDFT (2013) and Ministry of Defense (2012 – 2013)."
        ]
    }
];

export const education = [
    { title: "Postgraduate in AI & Machine Learning", meta: "PUC Minas · 2020 – 2022" },
    { title: "Master's in Risk Management", meta: "UnB · special student · Risk Mgmt; IT Project Mgmt" },
    { title: "B.Sc. Information Systems", meta: "UDF University Center · 2011 – 2015" }
];

export const publications = [
    {
        title: "Ontology-based CMS news authoring environment",
        venue: "11th IEEE International Conference on Semantic Computing, San Diego, USA, 2017"
    },
    {
        title: "Designing an Ontology-based Zika Virus news authoring environment for the Semantic Web",
        venue: "8th ACM MEDES, Hendaye, France, 2016"
    },
    {
        title: "Ontology-based Zika Virus news authoring environment for the Semantic Web",
        venue: "ONTOBRAS, Curitiba, 2016"
    },
    {
        text: "Research assistant on a semantic computational model for multimodal newsroom media <span class=\"venue\">(with Brunel University London)</span> and on ontologies for Brazilian federal open data."
    }
];
