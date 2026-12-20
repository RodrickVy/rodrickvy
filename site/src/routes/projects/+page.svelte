<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import ProjectEntry from '$lib/components/ProjectEntry.svelte';

	let { data } = $props();
	const open = $derived(data.projects.filter((p) => p.status).length);
</script>

<Seo
	title="Projects"
	description="Security labs, networking builds, and software projects by Rodrick Vyizigiro, each written up in full."
/>

<section class="wrap">
	<a class="mono home" href="/">← Profile</a>
	<p class="mono file-no">File 02 / Register</p>
	<h1>Projects</h1>
	<p class="intro">
		Things built, broken, and secured, written up the way I would want to read them: what it was, what I did, and what
		it taught me.
	</p>
	<p class="mono count">
		{data.projects.length} projects · {open} ongoing · {data.projects.length - open} complete
	</p>
	<hr class="rule heavy" />
	{#each data.projects as project, i (project.slug)}
		<ProjectEntry {project} index={i} full />
	{/each}
</section>

<style>
	section {
		padding-block: clamp(2rem, 7vw, 4rem) 0;
	}
	.home {
		display: inline-block;
		color: var(--soft);
		text-decoration: none;
		margin-bottom: 1.25rem;
	}
	.home:hover {
		color: var(--accent);
	}
	.file-no {
		color: var(--accent);
		margin: 0;
	}
	h1 {
		font-size: clamp(3rem, 9vw, 5.5rem);
		font-weight: 300;
		margin: 0.5rem 0 0;
	}
	.intro {
		color: var(--soft);
		max-width: 54ch;
		margin: 1.25rem 0 1.5rem;
		font-size: 1.15rem;
	}
	.count {
		color: var(--soft);
		margin: 0 0 0.75rem;
	}
	.heavy {
		height: 2px;
		background: var(--ink);
	}
</style>
