<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} · Rodrick Vyizigiro</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="wrap">
	<p class="mono file-no">Error {page.status}</p>
	<h1>No such <em>page</em>.</h1>
	<p>This page is not in the register. <a href="/projects">Browse the projects</a> or <a href="/">return to the profile</a>.</p>
</section>

<style>
	section {
		padding-block: clamp(3.5rem, 12vw, 7rem);
	}
	.file-no {
		color: var(--accent);
		margin: 0;
	}
	h1 {
		font-size: clamp(2.8rem, 9vw, 5.5rem);
		font-weight: 300;
		margin: 0.5rem 0 1.25rem;
	}
	h1 em {
		font-style: italic;
		color: var(--accent);
	}
	p:last-child {
		color: var(--soft);
		max-width: 46ch;
	}
	a {
		color: var(--accent);
	}
</style>
