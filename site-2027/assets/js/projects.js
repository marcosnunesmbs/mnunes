// assets/js/projects.js
export const projects = [
    {
        scene: "study",
        name: "JediStudy", width: 48, height: 48, loading: "lazy",
        url: "https://jedistudy.com.br/",
        imgSrc: "./img/logos/jedistudy.png",
        alt: "Logo of JediStudy",
        tag: "SaaS · Founder",
        featured: true,
        description: "AI study planner for Brazilian public exams. It reads the exam notice, cross-references past questions from the exam board and builds a study path that starts with what is asked most.",
        stack: "NestJS · BullMQ · React PWA · FastAPI + Gemini agents · MySQL · Redis · Hetzner · Coolify · Traefik"
    },
    {
        scene: "operator",
        featured: true,
        name: "Morpheus", width: 48, height: 48, loading: "lazy",
        url: "https://morpheusproject.xyz/",
        imgSrc: "./img/logos/morpheus.png",
        alt: "Logo of Morpheus",
        tag: "Open Source",
        description: "An AI operator that runs on your computer. It routes requests to specialized agents that can use local tools, work with databases and respond across chat channels.",
        stack: "LLMs · MCP · Google Workspace · Telegram · Discord · Ollama"
    },
    {
        scene: "cabinet",
        name: "Time de Ministros", width: 48, height: 48, loading: "lazy",
        url: "https://timeministros.mnunes.xyz/",
        imgSrc: "./img/logos/time-de-ministros.png",
        alt: "Logo of Time de Ministros",
        tag: "Web App",
        description: "Pick a political figure for each ministry of Lula's government, share your team with a link and see the ranking of the most chosen names."
    },
    {
        scene: "price",
        name: "CoinGecko MCP", width: 48, height: 48, loading: "lazy",
        url: "https://www.npmjs.com/package/mcp_coingecko_price_ts",
        imgSrc: "./assets/img/logos/mcp.svg",
        alt: "Logo of MCP Coingecko",
        tag: "NPM",
        description: "An MCP server that lets AI assistants look up cryptocurrency prices in a chosen currency using CoinGecko."
    },
    {
        scene: "telegram",
        name: "Coinpaprika BR Bot", width: 48, height: 48, loading: "lazy",
        url: "https://github.com/marcosnunesmbs/coinpaprika-br-bot",
        imgSrc: "./assets/img/logos/cppbr.jpg",
        alt: "Logo of Coinpaprika BR Bot",
        tag: "Telegram Bot",
        description: "A Telegram bot for checking prices and converting currencies with the Coinpaprika API. <a href='https://t.me/cppbr_bot' target='_blank' rel='noopener noreferrer'>Open the bot</a>."
    },
    {
        scene: "lotus",
        name: "Glaucia PSI", width: 48, height: 48, loading: "lazy",
        url: "https://glauciapsi.com/",
        imgSrc: "./img/logos/glaucia-psi.png",
        alt: "Logo of Glaucia PSI",
        tag: "Client",
        description: "A WordPress site for psychologist Glaucia Nunes. Visitors can explore therapy services and schedule appointments. Built with custom Elementor widgets."
    }
];
