<script lang="ts">
	import { tools } from '$lib/tools';
</script>

<!-- A running band of tools and standards, like a wire feed along the page. -->
<div class="band">
	<h2 class="sr-only">Tools and standards</h2>
	<div class="track">
		<ul class="row">
			{#each tools as t (t)}
				<li class="mono">{t}</li>
			{/each}
		</ul>
		<ul class="row dup" aria-hidden="true">
			{#each tools as t (t)}
				<li class="mono">{t}</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	.band {
		overflow: hidden;
		background: var(--surface);
		border-block: 1px solid var(--rule);
		padding-block: 0.7rem;
	}
	.track {
		display: flex;
		width: max-content;
		animation: run 64s linear infinite;
	}
	.band:hover .track {
		animation-play-state: paused;
	}
	@keyframes run {
		to {
			transform: translateX(-50%);
		}
	}
	.row {
		display: flex;
		align-items: center;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		white-space: nowrap;
		color: var(--soft);
		padding-inline: 1.1rem;
	}
	li::after {
		content: '◆';
		color: var(--accent);
		font-size: 0.6em;
		margin-left: 1.1rem;
		vertical-align: 0.15em;
	}

	/* No motion: show the list as a wrapped strip instead of a frozen scroll. */
	@media (prefers-reduced-motion: reduce) {
		.track {
			width: 100%;
			flex-wrap: wrap;
		}
		.row {
			flex-wrap: wrap;
			row-gap: 0.35rem;
			max-width: var(--max);
			margin-inline: auto;
			padding-inline: var(--gutter);
		}
		.dup {
			display: none;
		}
	}
</style>
