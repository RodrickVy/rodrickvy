import vercel from '@sveltejs/adapter-vercel';
import staticAdapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// The site is served from two places. Vercel sets VERCEL=1 when it runs the
// build itself, and gets its own adapter. Everywhere else, including a local
// build for `firebase deploy`, we write plain files to build/.
const onVercel = !!process.env.VERCEL;

/** @type {import('@sveltejs/kit').Config} */
export default {
	preprocess: vitePreprocess(),
	kit: {
		// Every page is rendered to HTML at build time either way, so crawlers
		// get full content and no request touches a server.
		adapter: onVercel ? vercel() : staticAdapter({ fallback: '404.html' }),
		prerender: { handleHttpError: 'warn' }
	}
};
