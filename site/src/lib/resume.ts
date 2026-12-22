// Resume content. Edit here, then run `npm run resume:pdf` to refresh the PDF.
export const resume = {
	name: 'Rodrick Vyizigiro',
	title: 'IT Support & Security | CompTIA Security+',
	contact: {
		location: 'Vancouver, BC, Canada',
		phone: '(343) 401-9289',
		email: 'rodrielnt@gmail.com'
	},
	// Printed on a second header line, so each one has to read as a URL on paper.
	profiles: [
		{ label: 'rodrickvy.vercel.app', url: 'https://rodrickvy.vercel.app' },
		{ label: 'linkedin.com/in/rodvy', url: 'https://www.linkedin.com/in/rodvy' },
		{ label: 'github.com/RodrickVy', url: 'https://github.com/RodrickVy' },
		{ label: 'medium.com/@rodrielnt', url: 'https://medium.com/@rodrielnt' },
		{ label: 'youtube.com/@rodvy', url: 'https://www.youtube.com/@rodvy' }
	],
	pdf: '/Rodrick-Vyizigiro-Resume.pdf',
	summary:
		'CompTIA Security+ certified Computer Systems Technology student with hands-on experience in hardware repair, system configuration, and user support. Recently ran a cyber security gap analysis against the CCCS Baseline Controls mapped to NIST CSF 2.0. Interested in IT support, security operations, and governance, risk and compliance.',
	skills: [
		{
			label: 'Security & Risk',
			items: 'CompTIA Security+, CCCS Baseline Cyber Security Controls, NIST CSF 2.0, control gap analysis, evidence gathering, risk documentation, access control, authentication'
		},
		{
			label: 'Support',
			items: 'Hardware troubleshooting, desktop/laptop repair, system setup, imaging, user support, volunteer onboarding'
		},
		{
			label: 'Systems & Networking',
			items: 'Windows, Windows Server, MDT, Active Directory, TCP/IP, DNS, DHCP, VLAN fundamentals, basic PowerShell, Linux basics'
		},
		{
			label: 'Other',
			items: 'C#, JavaScript, Excel, technical writing, stakeholder interviews, teamwork'
		}
	],
	certifications: [{ name: 'CompTIA Security+', issuer: 'CompTIA', year: '2026' }],
	experience: [
		{
			role: 'Hardware Technician Intern',
			org: 'ReuseTech BC',
			location: 'Burnaby, BC',
			dates: 'Jan 2026 - Dec 2026',
			points: [
				'Diagnosed, repaired, tested, and quality-checked laptops, desktops, monitors, and peripherals using structured refurbishment workflows.',
				'Imaged and deployed Windows machines with Windows Server and the Microsoft Deployment Toolkit (MDT), verifying each build against the quality standard.',
				'Conducted a cyber security gap analysis of the organization against the CCCS Baseline Cyber Security Controls, with each control mapped to NIST CSF 2.0.',
				'Built the workbook used to run it: 49 controls across 13 families, interview questions by role, required evidence per control, and a dashboard scoring compliance by family.',
				'Ran walkthrough interviews covering employee onboarding, volunteer access, and device intake, recording findings as observed state rather than assumption.',
				'Reported 55% of controls met, 33% partial, and 12% not met, with a written gap and residual risk note for every control not fully met.',
				'Supported and trained volunteers on refurbishment procedures, quality standards, and safe equipment handling.'
			]
		}
	],
	volunteer: [
		{
			role: 'Digital Literacy Program Coordinator',
			org: 'Africa-Canada Education Foundation',
			location: 'Surrey, BC',
			dates: 'Jun 2025 - Present',
			points: [
				'Designed a beginner digital literacy curriculum based on the BC Digital Literacy Framework, written for learners with little or no tech experience.'
			]
		},
		{
			role: 'Audio/Visual Volunteer',
			org: 'Westminster SDA Church',
			location: 'New Westminster, BC',
			dates: '2021 - 2023',
			points: [
				'Created the slides shown during weekly services.',
				'Worked with the AV team and program participants to keep each service running smoothly.',
				'Handled technical issues and troubleshot equipment live, mid-service when needed.'
			]
		}
	],
	projects: [
		{
			name: 'Healthcare Security Lab',
			text: 'Clinic network on Proxmox, OPNsense, and Windows Server, aligned to HIPAA and B.C. PIPA: VLAN segmentation, Active Directory, Group Policy, RADIUS/802.1X.'
		},
		{
			name: 'Plantagochi, StormHacks (SFU)',
			text: 'Hackathon team project: an ESP32 module in C++ reporting plant health to a Node.js server and dashboard.'
		},
		{
			name: 'Celebrated',
			text: 'Published iOS app in Flutter and Firebase: authentication, shared-list access rules, expiring invites, Cloud Functions reminders.'
		}
	],
	education: [
		{
			credential: 'Diploma in Computer Systems Technology (in progress)',
			school: 'British Columbia Institute of Technology (BCIT)',
			location: 'Burnaby, BC'
		}
	]
};
