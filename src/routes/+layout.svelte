<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}

<style lang="postcss">
	@reference "../app.css";
	:global(body) {
		@apply bg-stone-900;
	}
</style>
