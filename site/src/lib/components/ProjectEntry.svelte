<script lang="ts">
	import { projectImage } from '$lib/images';
	import type { Picture, ProjectMeta } from '$lib/types';

	let { project, index, full = false }: { project: ProjectMeta; index: number; full?: boolean } = $props();

	const pics = $derived(project.images.map(projectImage).filter((p): p is Picture => !!p));
	const thumb = $derived(pics[0]);
	const tall = $derived(!!thumb && thumb.img.h / thumb.img.w > 1.6);
	const ref = $derived(`PRJ-${String(index + 1).padStart(3, '0')}`);
	const year = $derived(project.date.slice(0, 4));
</script>

<article class="entry">
	<div class="ref">
		<p class="mono no">{ref}</p>
		<p class="mono year">{year}</p>
		{#if project.status}
			<p class="mono status">{project.status}</p>
		{:else}
			<p class="mono closed">Complete</p>
		{/if}
	</div>

	<div class="body">
		<h3><a href="/projects/{project.slug}">{project.title}</a></h3>
		<p class="summary">{project.summary}</p>
		<p class="mono tags">{project.tags.join(' · ')}</p>
		{#if full && project.links.length}
			<ul class="out mono" aria-label="{project.title} links">
				{#each project.links as l (l.url)}
					<li><a href={l.url} rel="noopener" target="_blank">{l.label} ↗</a></li>
				{/each}
			</ul>
		{/if}
	</div>

	<div class="aside">
		{#if thumb}
			<div class="thumb" class:tall>
				<enhanced:img src={thumb} alt="" sizes="(max-width: 52rem) 90vw, 9rem" loading={index < 2 ? 'eager' : 'lazy'} />
			</div>
		{/if}
		<span class="mono open" aria-hidden="true">Open project →</span>
	</div>
</article>

<style>
	.entry {
		position: relative;
		display: grid;
		grid-template-columns: 6.5rem minmax(0, 1fr) 10rem;
		gap: 1.75rem;
		padding: 1.5rem 0.75rem 1.5rem 0;
		border-top: 1px solid var(--rule);
		transition: background 0.15s;
	}
	.entry:last-of-type {
		border-bottom: 1px solid var(--rule);
	}
	.entry:hover {
		background: var(--surface);
	}
	.ref p {
		margin: 0 0 0.3rem;
	}
	.no {
		color: var(--accent);
	}
	.year,
	.tags {
		color: var(--soft);
	}
	.status {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--accent);
	}
	.status::before {
		content: '';
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--accent);
		animation: pulse 1.8s ease-in-out infinite;
	}
	@keyframes pulse {
		50% {
			opacity: 0.2;
		}
	}
	.closed {
		color: var(--soft);
	}
	h3 {
		font-size: clamp(1.45rem, 3vw, 1.9rem);
	}
	h3 a {
		text-decoration: none;
	}
	/* The whole row opens the file; only the title is a link for screen readers. */
	h3 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	.entry:hover h3 a {
		color: var(--accent);
	}
	.summary {
		margin: 0.4rem 0 0.6rem;
		color: var(--soft);
		max-width: 56ch;
	}
	.tags {
		margin: 0;
	}
	/* Outbound links sit above the row overlay so they stay clickable. */
	.out {
		position: relative;
		z-index: 1;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		margin: 0.9rem 0 0;
		padding: 0;
	}
	.out a {
		display: inline-block;
		padding: 0.3rem 0.6rem;
		border: 1px solid var(--rule);
		color: var(--soft);
		text-decoration: none;
	}
	.out a:hover {
		border-color: var(--accent);
		color: var(--accent);
	}
	.aside {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.6rem;
		text-align: right;
	}
	.thumb {
		width: 9rem;
		aspect-ratio: 4 / 3;
		overflow: hidden;
		border: 1px solid var(--rule);
		background: var(--surface);
	}
	.thumb :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: grayscale(1) contrast(1.04);
		transition: filter 0.25s;
	}
	/* Phone screenshots: show the top of the screen, not a crop of the middle. */
	.thumb.tall :global(img) {
		object-position: top;
	}
	.entry:hover .thumb :global(img) {
		filter: none;
	}
	.open {
		margin-top: auto;
		color: var(--accent);
		opacity: 0;
		transition: opacity 0.15s;
	}
	.entry:hover .open,
	.entry:focus-within .open {
		opacity: 1;
	}

	/* On a phone the row becomes a stacked card: annotations, text, then the plate. */
	@media (max-width: 52rem) {
		.entry {
			grid-template-columns: 1fr;
			gap: 0.9rem;
			padding-right: 0;
		}
		.ref {
			display: flex;
			flex-wrap: wrap;
			gap: 0 0.9rem;
		}
		.ref p {
			margin: 0;
		}
		.aside {
			align-items: stretch;
			text-align: left;
		}
		.thumb {
			width: 100%;
			aspect-ratio: 16 / 9;
		}
		.thumb.tall {
			aspect-ratio: 3 / 2;
		}
		.open {
			opacity: 1;
		}
	}
</style>
