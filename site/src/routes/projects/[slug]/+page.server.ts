import { error } from '@sveltejs/kit';
import { getProject, getProjects } from '$lib/server/projects';

export const entries = () => getProjects().map(({ slug }) => ({ slug }));

export function load({ params }) {
	const project = getProject(params.slug);
	if (!project) error(404, 'Project not found');
	// Reference numbers follow the register's order, so PRJ-002 is the same project everywhere.
	return { project, index: getProjects().findIndex((p) => p.slug === params.slug) };
}
