<script lang="ts">
	import type { PageProps } from './$types';
	import BlogTree from './BlogTree.svelte';

	const { data }: PageProps = $props();
</script>

<div class="m-10">
	<h1 class="mb-2 text-4xl font-bold text-stone-50">Welcome to my blog!!</h1>
	<h2 class="text-2xl font-bold text-stone-50">Posts</h2>
	<BlogTree tree={data.structure} />
</div>
