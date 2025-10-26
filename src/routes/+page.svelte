<script lang="ts">
	import type { PageProps } from './$types';
	import { resolve } from '$app/paths';

	interface files {
		subdirs: { [key: string]: files };
		pages: { [key: string]: [string, Record<string, unknown> | undefined] };
	}
	const { data }: PageProps = $props();
</script>

{#snippet blogLink(data: files)}
	<div class="mb-2 ml-2">
		{#each Object.entries(data.pages) as [name, [path, metadata]], i (i)}
			<a class="text-stone-300" href={resolve(`/blog/${path}`)}>{name}</a>
		{/each}
		{#each Object.entries(data.subdirs) as [name, d], i (i)}
			<p class="text-stone-500">{`${name}/`}</p>
			{@render blogLink(d)}
		{/each}
	</div>
{/snippet}

<div class="m-10">
	<h1 class="mb-2 text-4xl font-bold text-stone-50">Welcome to my blog!!</h1>
	<h2 class="text-2xl font-bold text-stone-50">Posts</h2>
	{@render blogLink(data.structure)}
</div>
