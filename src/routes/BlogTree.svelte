<script lang="ts">
	import BlogTree from './BlogTree.svelte';
	import { resolve } from '$app/paths';

	interface tree_T {
		subdirs: { [key: string]: tree_T };
		pages: { [key: string]: [string, Record<string, unknown> | undefined] };
	}

	interface Props {
		tree: tree_T;
	}

	const { tree }: Props = $props();
	let open = $state(new Array(Object.keys(tree.subdirs).length).fill(true));
</script>

<div class="mb-2 ml-4">
	{#each Object.entries(tree.pages) as [name, [path, metadata]], i (i)}
		<a class="text-stone-300" href={resolve(`/blog/${path}`)}>{name}</a>
	{/each}
	{#each Object.entries(tree.subdirs) as [name, d], i (i)}
		<button class="block text-stone-500" onclick={() => (open[i] = !open[i])}>{`${name}/`}</button>
		{#if open[i]}
			<BlogTree tree={d} />
		{/if}
	{/each}
</div>
