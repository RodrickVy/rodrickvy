import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
export default {
	preprocess: vitePreprocess(),
	kit: {
		// Every page is rendered to plain HTML at build time, so crawlers get full
		// content and Vercel serves it from the edge with no function on the path.
		adapter: adapter(),
		prerender: { handleHttpError: 'warn' }
	}
};
