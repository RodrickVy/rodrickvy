// Work history as shown on the site. The resume has its own copy in resume.ts.
export type Role = {
	role: string;
	org: string;
	location: string;
	dates: string;
	description: string;
	duties: string[];
	projects: { name: string; text: string }[];
	skills: string[];
};

export const work: Role[] = [
	{
		role: 'Hardware Technician Intern',
		org: 'ReuseTech BC',
		location: 'Burnaby, BC',
		dates: 'Jan 2026 to Dec 2026',
		description:
			'A non-profit that refurbishes donated computers and sends them to schools, charities, and families across British Columbia. I worked on the repair floor for a year, and I also ran the organisation through its first cyber security gap analysis.',
		duties: [
			'Diagnosed, repaired, tested, and quality-checked laptops, desktops, monitors, and peripherals through a structured refurbishment workflow.',
			'Imaged and deployed Windows machines using Windows Server and the Microsoft Deployment Toolkit, then verified each one against the quality standard before it shipped.',
			'Supported and trained volunteers on repair procedures, quality standards, and safe equipment handling.'
		],
		projects: [
			{
				name: 'Cyber security gap analysis',
				text: 'Assessed the organisation against the CCCS Baseline Cyber Security Controls, every control mapped to NIST CSF 2.0. I built the workbook that ran it: 49 controls across 13 families, interview questions by role, the evidence each control needed, and a dashboard scoring compliance by family. I ran walkthrough interviews on employee onboarding, volunteer access, and device intake, and recorded findings as observed state rather than assumption. Result: 55% of controls met, 33% partial, 12% not met, each gap written up with its residual risk.'
			}
		],
		skills: [
			'NIST CSF 2.0',
			'CCCS Baseline Controls',
			'Gap analysis',
			'Risk documentation',
			'Stakeholder interviews',
			'Hardware diagnostics',
			'Windows imaging and deployment',
			'Technical writing'
		]
	}
];
