<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import ProjectEntry from '$lib/components/ProjectEntry.svelte';
	import Ticker from '$lib/components/Ticker.svelte';
	import { site } from '$lib/site';
	import { avatar } from '$lib/portrait';
	import { work } from '$lib/work';
	import badge from '$lib/assets/security-plus.png?enhanced';

	let { data } = $props();

	const links = [
		{ label: 'Résumé', href: site.links.resume, external: false },
		{ label: 'LinkedIn', href: site.links.linkedin, external: true },
		{ label: 'GitHub', href: site.links.github, external: true },
		{ label: 'Medium', href: site.links.medium, external: true },
		{ label: 'YouTube', href: site.socials.youtube, external: true }
	];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Person',
				'@id': `${site.url}/#person`,
				name: site.name,
				url: site.url,
				jobTitle: site.jobTitle,
				description: site.description,
				knowsAbout: site.skills,
				hasCredential: {
					'@type': 'EducationalOccupationalCredential',
					name: site.cert.name,
					url: site.cert.verify,
					recognizedBy: { '@type': 'Organization', name: site.cert.issuer },
					credentialCategory: 'certification'
				},
				alumniOf: { '@type': 'CollegeOrUniversity', name: 'British Columbia Institute of Technology' },
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Vancouver',
					addressRegion: 'BC',
					addressCountry: 'CA'
				},
				sameAs: [site.links.linkedin, site.links.github, site.links.medium, ...Object.values(site.socials)]
			},
			{
				'@type': 'WebSite',
				'@id': `${site.url}/#website`,
				url: site.url,
				name: site.name,
				publisher: { '@id': `${site.url}/#person` }
			}
		]
	};
</script>

<Seo type="profile" {jsonLd} />

<section class="wrap hero" aria-labelledby="name">
	<div class="id">
		{#if avatar}
			<figure class="avatar">
				<enhanced:img src={avatar} alt={site.name} sizes="11rem" fetchpriority="high" />
			</figure>
		{/if}
		<div>
			<p class="mono file-no">File 01 / Profile</p>
			<h1 id="name">Rodrick<br /><em>Vyizigiro</em></h1>
		</div>
	</div>

	<p class="mono role">
		{site.jobTitle}, ReuseTech BC, 2026 <span aria-hidden="true">·</span> Computer Systems Technology, BCIT
	</p>
	<p class="tagline">{site.tagline}</p>
	<p class="abstract">{site.description}</p>

	<ul class="links" aria-label="Profiles">
		{#each links as l (l.label)}
			<li>
				<a
					class="mono"
					class:primary={l.label === 'Résumé'}
					href={l.href}
					rel={l.external ? 'me noopener' : undefined}
					target={l.external ? '_blank' : undefined}
				>
					{l.label}<span aria-hidden="true">{l.external ? ' ↗' : ' →'}</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<Ticker />

<section class="wrap block" aria-labelledby="experience">
	<header class="shead">
		<h2 id="experience"><span class="mono num">02</span> Experience</h2>
		<a class="mono all" href="/resume">Full résumé →</a>
	</header>

	{#each work as job (job.org)}
		<article class="job">
			<div class="meta">
				<p class="mono dates">{job.dates}</p>
				<p class="mono loc">{job.location}</p>
			</div>

			<div class="body">
				<h3>{job.role}</h3>
				<p class="org">{job.org}</p>
				<p class="desc">{job.description}</p>

				<h4 class="mono label">On the floor</h4>
				<ul class="duties">
					{#each job.duties as d (d)}
						<li>{d}</li>
					{/each}
				</ul>

				{#each job.projects as pr (pr.name)}
					<div class="proj">
						<h4>{pr.name}</h4>
						<p>{pr.text}</p>
					</div>
				{/each}

				<h4 class="mono label">Skills</h4>
				<ul class="tags">
					{#each job.skills as s (s)}
						<li class="mono">{s}</li>
					{/each}
				</ul>
			</div>
		</article>
	{/each}

	<div class="creds">
		<a class="cred" href={site.cert.verify} rel="noopener" target="_blank">
			<enhanced:img src={badge} alt="" sizes="3.25rem" loading="lazy" />
			<span>
				<strong>{site.cert.name}</strong>
				<span class="mono verify">Verify on Credly ↗</span>
			</span>
		</a>
		<div class="cred">
			<span>
				<strong>Computer Systems Technology</strong>
				<span class="mono soft">BCIT · In progress</span>
			</span>
		</div>
	</div>
</section>

<hr class="rule" />

<section class="wrap block" aria-labelledby="cases">
	<header class="shead">
		<h2 id="cases"><span class="mono num">03</span> Projects</h2>
		<a class="mono all" href="/projects">All {data.total} projects →</a>
	</header>
	{#each data.projects as project, i (project.slug)}
		<ProjectEntry {project} index={i} />
	{/each}
</section>

<hr class="rule" />

<section class="wrap block two" aria-labelledby="writing">
	<div>
		<header class="shead"><h2 id="writing"><span class="mono num">04</span> Field notes</h2></header>
		{#if data.posts.length}
			<ol class="posts">
				{#each data.posts as post (post.url)}
					<li>
						<a href={post.url} rel="noopener" target="_blank">
							<span class="title">{post.title}</span>
							<time class="mono" datetime={post.date}>{post.date}</time>
						</a>
					</li>
				{/each}
			</ol>
			<a class="mono all" href={site.links.medium} rel="me noopener" target="_blank">All writing on Medium ↗</a>
		{:else}
			<p class="note">
				Notes on what broke, what held, and what I got wrong the first time.
				<a href={site.links.medium} rel="me noopener" target="_blank">Read on Medium ↗</a>
			</p>
		{/if}
	</div>
	<div>
		<header class="shead"><h2 id="offrecord"><span class="mono num">05</span> Off the record</h2></header>
		<p class="note">
			Away from the desk I write, ride mountain bikes, and bake bread that is improving considerably faster than my
			descents.
		</p>
	</div>
</section>

<style>
	.hero {
		padding-block: clamp(2.25rem, 7vw, 4rem) clamp(2rem, 6vw, 3.25rem);
	}
	.id {
		display: flex;
		align-items: center;
		gap: clamp(1.25rem, 4vw, 2.25rem);
	}
	/* An ID photo, filed with the cover sheet. */
	.avatar {
		margin: 0;
		flex: none;
		width: clamp(6rem, 22vw, 11rem);
	}
	.avatar :global(img) {
		width: 100%;
		aspect-ratio: 1;
		border-radius: 50%;
		object-fit: cover;
		border: 1px solid var(--rule);
		outline: 1px solid var(--rule);
		outline-offset: 5px;
		filter: grayscale(1) contrast(1.05);
		transition: filter 0.35s ease;
	}
	.avatar:hover :global(img) {
		filter: none;
	}
	.file-no {
		color: var(--accent);
		margin: 0;
	}
	h1 {
		font-size: clamp(2.6rem, 10vw, 6rem);
		font-weight: 300;
		line-height: 0.92;
		margin: 0.5rem 0 0;
	}
	h1 em {
		font-style: italic;
		color: var(--accent);
	}
	.role {
		color: var(--soft);
		margin: 1.75rem 0 0;
		line-height: 1.9;
	}
	.tagline {
		font-size: clamp(1.25rem, 3vw, 1.75rem);
		font-style: italic;
		color: var(--soft);
		margin: 0.85rem 0 0;
		max-width: 26ch;
	}
	/* Opening paragraph of a report, set like one. */
	.abstract {
		margin: 1.4rem 0 0;
		max-width: 60ch;
	}
	.abstract::first-letter {
		float: left;
		font-size: 3.4em;
		line-height: 0.78;
		padding: 0.08em 0.12em 0 0;
		color: var(--accent);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		list-style: none;
		margin: 2rem 0 0;
		padding: 0;
		clear: both;
	}
	.links a {
		display: inline-block;
		text-decoration: none;
		padding: 0.6rem 0.95rem;
		border: 1px solid var(--rule);
		color: var(--soft);
		transition:
			border-color 0.15s,
			color 0.15s;
	}
	.links a:hover {
		border-color: var(--accent);
		color: var(--accent);
	}
	.links a.primary {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--accent-ink);
	}
	.links a.primary:hover {
		color: var(--accent-ink);
		filter: brightness(1.08);
	}

	.block {
		padding-block: clamp(2.5rem, 6vw, 3.75rem);
	}
	.shead {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 1.5rem;
	}
	h2 {
		font-size: clamp(1.75rem, 4vw, 2.6rem);
	}
	.num {
		color: var(--accent);
		margin-right: 0.3rem;
	}
	.all {
		color: var(--soft);
		text-decoration: none;
	}
	.all:hover {
		color: var(--accent);
	}

	.job {
		display: grid;
		grid-template-columns: 9.5rem minmax(0, 1fr);
		gap: 1.75rem;
		border-top: 2px solid var(--ink);
		padding-top: 1.5rem;
	}
	.meta p {
		margin: 0 0 0.35rem;
		color: var(--soft);
	}
	.meta .dates {
		color: var(--ink);
	}
	h3 {
		font-size: clamp(1.5rem, 3.5vw, 2rem);
	}
	.org {
		margin: 0.2rem 0 0;
		font-style: italic;
		color: var(--accent);
		font-size: 1.15rem;
	}
	.desc {
		margin: 1rem 0 0;
		max-width: 62ch;
	}
	.label {
		margin: 1.75rem 0 0.6rem;
		color: var(--soft);
		font-weight: 400;
	}
	.duties {
		margin: 0;
		padding-left: 1.1rem;
		max-width: 64ch;
	}
	.duties li {
		margin-bottom: 0.4rem;
		color: var(--soft);
	}
	.duties li::marker {
		color: var(--accent);
	}
	/* The one piece of work worth its own frame. */
	.proj {
		margin-top: 1.75rem;
		border-left: 2px solid var(--accent);
		background: var(--surface);
		padding: 1.1rem 1.25rem;
	}
	.proj h4 {
		margin: 0;
		font-size: 1.2rem;
		font-weight: 600;
	}
	.proj p {
		margin: 0.5rem 0 0;
		color: var(--soft);
		max-width: 62ch;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.tags li {
		border: 1px solid var(--rule);
		color: var(--soft);
		padding: 0.3rem 0.6rem;
	}

	.creds {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2.5rem;
		margin-top: 2.25rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--rule);
	}
	.cred {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
	}
	.cred :global(img) {
		width: 3rem;
		height: 3rem;
		flex: none;
	}
	.cred strong {
		display: block;
		font-weight: 600;
		font-size: 1rem;
	}
	.verify {
		color: var(--accent);
	}
	.soft {
		color: var(--soft);
	}

	.two {
		display: grid;
		grid-template-columns: 1.3fr 1fr;
		gap: clamp(2rem, 5vw, 3.5rem);
	}
	.posts {
		list-style: none;
		margin: 0 0 1rem;
		padding: 0;
		border-top: 1px solid var(--rule);
	}
	.posts a {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding: 0.9rem 0;
		border-bottom: 1px solid var(--rule);
		text-decoration: none;
	}
	.posts .title {
		font-size: 1.15rem;
	}
	.posts a:hover .title {
		color: var(--accent);
	}
	.posts time {
		color: var(--soft);
		white-space: nowrap;
	}
	.note {
		color: var(--soft);
		max-width: 48ch;
		margin: 0;
	}
	.note a {
		color: var(--accent);
	}

	@media (max-width: 52rem) {
		.job {
			grid-template-columns: 1fr;
			gap: 1rem;
		}
		.meta {
			display: flex;
			flex-wrap: wrap;
			gap: 0 1rem;
		}
		.two {
			grid-template-columns: 1fr;
		}
		.posts a {
			flex-direction: column;
			gap: 0.25rem;
		}
	}
	@media (max-width: 30rem) {
		.id {
			gap: 1rem;
		}
		.tagline {
			max-width: none;
		}
	}
</style>
