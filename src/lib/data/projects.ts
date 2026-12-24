export interface Project {
	title: string;
	description: string;
	link: string;
	tags?: string[];
	year: string;
	logo?: string;
}

export const projects: Project[] = [
	{
		title: 'LetRetro',
		description: 'An AI-powered retrospective and team feedback suite for IT teams. It helps teams reflect on their work and share feedback.',
		link: 'https://letretro.com',
		tags: ['SaaS', 'Product'],
		year: '2025',
		logo: '/assets/images/letretro.png'
	},
	{
		title: 'Thuli-VAD',
		description: 'A lightweight, experimental voice activity detector trained on English and ten Indian languages for local speech detection.',
		link: 'https://huggingface.co/d5v7/thuli-vad',
		tags: ['AI', 'Audio', 'Voice Activity Detection'],
		year: '2026'
	},
	{
		title: 'Agent Terminal',
		description:
			'A terminal built for working with AI agents. It includes project workspaces, live process metrics, and native Claude Code and Codex support.',
		link: 'https://github.com/DaniAkash/agent-terminal',
		tags: ['Tool', 'AI Agent', 'Terminal', 'Open Source'],
		year: '2026'
	},
	{
		title: 'agentstat',
		description: 'A Rust library for checking AI account usage. It provides access to quotas, balances, and reset times.',
		link: 'https://github.com/d5v7/agentstat',
		tags: ['Rust', 'Tool', 'AI', 'Open Source'],
		year: '2026'
	},
	{
		title: 'Prevu',
		description: 'A local-first tool for previewing social link cards. It lets you check how links will appear before deployment.',
		link: 'https://github.com/d5v7/prevu',
		tags: ['Tool', 'Rust', 'Web'],
		year: '2026',
		logo: '/assets/images/prev.png'
	},
	{
		title: 'Clynk',
		description: 'A secure, open-source clipboard synchronization tool for Android and PC. It keeps copied content in sync across devices.',
		link: 'https://github.com/d5v7/clynk',
		tags: ['Tool', 'Android', 'Open Source'],
		year: '2026',
		logo: '/assets/images/clynk.png'
	},
	{
		title: 'Guro',
		description: 'A lightweight system monitoring and benchmarking toolkit. It provides Python tools for observing and measuring system performance.',
		link: 'https://github.com/d5v7/guro',
		tags: ['Tool', 'Python', 'System Monitoring', 'Benchmarking'],
		year: '2025',
		logo: '/assets/images/guro.png'
	},
	{
		title: 'Hallx',
		description: 'A lightweight hallucination risk engine for LLM outputs. It is model-agnostic and built with Python.',
		link: 'https://github.com/d5v7/hallx',
		tags: ['Tool', 'Python', 'LLM'],
		year: '2026',
		logo: '/assets/images/hallx.png'
	},
	{
		title: 'Resume Parser Agent',
		description: 'A resume parsing tool based on the OpenResume four-step algorithm. It is available as an agent skill, CLI tool, npm library, and MCP server.',
		link: 'https://github.com/d5v7/resume-parser',
		tags: ['AI Agent', 'Typescript', 'Resume Parser', 'MCP', 'ATS CLI'],
		year: '2026',
		logo: '/assets/images/resume-parser.png'
	},
	{
		title: 'Quickwash',
		description: 'A laundry pickup and delivery management system for washermen and ironers. It is built with React, Express, and Prisma.',
		link: 'https://github.com/d5v7/quickwash/',
		tags: ['React', 'Expressjs', 'Prisma OEM', 'Fullstack'],
		year: '2025',
		logo: '/assets/images/resume-analyzer.png'
	},
	{
		title: 'Resume Analyser',
		description: 'A tool for evaluating how well a resume fits a job description. It helps users assess their resume against a specific role.',
		link: 'https://github.com/d5v7/resume-analyzer',
		tags: ['AI', 'Career'],
		year: '2024',
		logo: '/assets/images/resume-analyzer.png'
	}
];
