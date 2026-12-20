<script lang="ts">
	import '@fontsource/newsreader/300.css';
	import '@fontsource/newsreader/400.css';
	import '@fontsource/newsreader/600.css';
	import '@fontsource/newsreader/400-italic.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '../app.css';
	import { site } from '$lib/site';

	let { children } = $props();

	// No bar at the top: everything you need to get around lives down here.
	const foot = [
		{ label: 'Profile', href: '/' },
		{ label: 'Projects', href: '/projects' },
		{ label: 'Résumé', href: '/resume' },
		{ label: 'LinkedIn', href: site.links.linkedin, external: true },
		{ label: 'GitHub', href: site.links.github, external: true },
		{ label: 'Medium', href: site.links.medium, external: true },
		{ label: 'YouTube', href: site.socials.youtube, external: true }
	];
</script>

<a class="skip" href="#main">Skip to content</a>

<main id="main">
	{@render children()}
</main>

<footer class="wrap foot no-print">
	<hr class="rule" />
	<div class="cols">
		<div class="who">
			<p class="mono">© {new Date().getFullYear()} {site.name} · {site.location}</p>
			<span class="mono stamp">Open to work</span>
		</div>
		<ul aria-label="Site and profiles">
			{#each foot as l (l.label)}
				<li>
					<a
						class="mono"
						href={l.href}
						rel={l.external ? 'me noopener' : undefined}
						target={l.external ? '_blank' : undefined}
					>
						{l.label}{#if l.external}<span aria-hidden="true"> ↗</span>{/if}
					</a>
				</li>
			{/each}
		</ul>
	</div>
</footer>

<style>
	.foot {
		margin-top: 5rem;
	}
	.cols {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1.5rem 2rem;
		padding-block: 1.75rem 2.5rem;
	}
	.who {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.9rem;
	}
	.who p {
		margin: 0;
		color: var(--soft);
	}
	/* A rubber stamp at the foot of the last page. */
	.stamp {
		border: 1px solid var(--accent);
		color: var(--accent);
		padding: 0.15rem 0.5rem;
		transform: rotate(-1.2deg);
	}
	.cols ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem 1.5rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.cols a {
		color: var(--soft);
		text-decoration: none;
		transition: color 0.15s;
	}
	.cols a:hover {
		color: var(--accent);
	}
</style>
