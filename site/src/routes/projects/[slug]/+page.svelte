<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { projectImage } from '$lib/images';
	import { site } from '$lib/site';
	import type { Picture } from '$lib/types';

	let { data } = $props();
	const p = $derived(data.project);
	const pics = $derived(p.images.map(projectImage).filter((x): x is Picture => !!x));
	const ref = $derived(`PRJ-${String(data.index + 1).padStart(3, '0')}`);
	const period = $derived(
		new Date(p.date).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', timeZone: 'UTC' })
	);

	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'CreativeWork',
		name: p.title,
		abstract: p.summary,
		dateCreated: p.date,
		keywords: p.tags.join(', '),
		url: `${site.url}/projects/${p.slug}`,
		author: { '@type': 'Person', name: site.name, url: site.url }
	});
</script>

<Seo title={p.title} description={p.summary} type="article" image={pics[0]?.img.src} {jsonLd} />

<article class="wrap">
	<nav aria-label="Breadcrumb" class="mono crumbs">
		<a href="/">Profile</a> / <a href="/projects">Projects</a> / <span aria-current="page">{ref}</span>
	</nav>

	<header>
		<p class="mono file-no">{ref} / Project</p>
		<h1>{p.title}</h1>
		<p class="summary">{p.summary}</p>
	</header>

	<hr class="rule heavy" />

	<div class="layout">
		<div class="prose">
			{@html p.html}
			<a class="back mono" href="/projects">← All projects</a>
		</div>

		<aside aria-label="File details">
			<dl>
				<div><dt class="mono">Status</dt><dd class:open={!!p.status}>{p.status ?? 'Complete'}</dd></div>
				<div><dt class="mono">Period</dt><dd><time datetime={p.date}>{period}</time></dd></div>
				<div><dt class="mono">Stack</dt><dd>{p.tags.join(', ')}</dd></div>
			</dl>
			{#if p.links.length}
				<ul class="links">
					{#each p.links as l (l.url)}
						<li><a class="mono" href={l.url} rel="noopener" target="_blank">{l.label} ↗</a></li>
					{/each}
				</ul>
			{/if}
		</aside>
	</div>

	{#if pics.length}
		<section class="exhibits" aria-label="Exhibits">
			<hr class="rule" />
			<p class="mono ex-head">Exhibits</p>
			<div class="gallery" class:single={pics.length === 1}>
				{#each pics as img, i (img.img.src)}
					<figure class:tall={img.img.h / img.img.w > 1.6}>
						<enhanced:img
							src={img}
							alt="{p.title}, exhibit {i + 1} of {pics.length}"
							sizes={pics.length === 1 ? '(min-width: 72rem) 64rem, 100vw' : '(min-width: 48rem) 31rem, 100vw'}
							loading={i === 0 ? 'eager' : 'lazy'}
						/>
						<figcaption class="mono">Ex. {String.fromCharCode(65 + i)} · {p.title}</figcaption>
					</figure>
				{/each}
			</div>
		</section>
	{/if}
</article>

<style>
	article {
		padding-block: 1.5rem 0;
	}
	.crumbs {
		color: var(--soft);
	}
	.crumbs a {
		text-decoration: none;
	}
	.crumbs a:hover {
		color: var(--accent);
	}
	header {
		max-width: 46rem;
		padding-block: clamp(2rem, 6vw, 3.25rem) 1.75rem;
	}
	.file-no {
		color: var(--accent);
		margin: 0;
	}
	h1 {
		font-size: clamp(2.6rem, 7.5vw, 4.75rem);
		font-weight: 300;
		margin: 0.5rem 0 0;
	}
	.summary {
		font-size: 1.3rem;
		font-style: italic;
		color: var(--soft);
		margin: 1.1rem 0 0;
	}
	.heavy {
		height: 2px;
		background: var(--ink);
	}
	.layout {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 15rem;
		gap: clamp(2rem, 5vw, 3.5rem);
		padding-top: 2.25rem;
	}
	.prose {
		max-width: 42rem;
	}
	.prose :global(h2) {
		font-size: 1.6rem;
		margin: 2.25rem 0 0.6rem;
	}
	.prose :global(h2:first-child) {
		margin-top: 0;
	}
	.prose :global(h2)::before {
		content: '§ ';
		color: var(--accent);
	}
	.prose :global(p) {
		margin: 0 0 1rem;
	}
	.prose :global(ul) {
		padding-left: 1.2rem;
	}
	.prose :global(li) {
		margin: 0.3rem 0;
	}
	.prose :global(li::marker) {
		color: var(--accent);
	}
	.prose :global(a) {
		color: var(--accent);
	}
	.prose :global(code) {
		font-family: var(--mono);
		font-size: 0.85em;
		background: var(--surface);
		border: 1px solid var(--rule);
		padding: 0.05rem 0.3rem;
	}
	.prose :global(pre) {
		background: var(--surface);
		border: 1px solid var(--rule);
		padding: 1rem;
		overflow-x: auto;
	}
	.prose :global(pre code) {
		border: 0;
		padding: 0;
	}

	aside {
		border-left: 1px solid var(--rule);
		padding-left: 1.5rem;
		align-self: start;
		position: sticky;
		top: 1.5rem;
	}
	dl {
		margin: 0;
	}
	dl div {
		padding-bottom: 0.9rem;
	}
	dt {
		color: var(--soft);
	}
	dd {
		margin: 0.15rem 0 0;
		font-size: 0.95rem;
	}
	dd.open {
		color: var(--accent);
	}
	.links {
		list-style: none;
		margin: 0.25rem 0 0;
		padding: 0.9rem 0 0;
		border-top: 1px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}
	.links a {
		text-decoration: none;
		color: var(--accent);
	}
	.links a:hover {
		text-decoration: underline;
	}

	.exhibits {
		padding-top: 2.5rem;
	}
	.ex-head {
		color: var(--soft);
		margin: 1.25rem 0;
	}
	.gallery {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
		gap: 1.5rem;
	}
	.gallery.single {
		grid-template-columns: 1fr;
		max-width: 52rem;
	}
	figure {
		margin: 0;
	}
	figure :global(img) {
		width: 100%;
		border: 1px solid var(--rule);
		background: var(--surface);
	}
	/* Phone screenshots stay whole rather than being cropped to a band. */
	figure.tall :global(img) {
		width: auto;
		max-height: 32rem;
		margin-inline: auto;
	}
	figcaption {
		color: var(--soft);
		margin-top: 0.6rem;
	}

	@media (max-width: 56rem) {
		.layout {
			grid-template-columns: 1fr;
		}
		aside {
			position: static;
			border-left: 0;
			border-top: 1px solid var(--rule);
			padding-left: 0;
			padding-top: 1.25rem;
			order: -1;
		}
	}
	.back {
		display: inline-block;
		margin-top: 2.5rem;
		color: var(--soft);
		text-decoration: none;
	}
	.back:hover {
		color: var(--accent);
	}
</style>
