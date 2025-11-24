<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { onNavigate } from '$app/navigation';

	let { children } = $props();

	let transitioning = $state(false);

	onNavigate((nav) => {
		return new Promise(async (res) => {
			transitioning = true;
			await new Promise((res) => setTimeout(res, 300));
			res();
			await nav.complete;
			transitioning = false;
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<div
	class={`fixed ${transitioning ? 'bottom-0 h-full ease-in' : 'top-0 h-0 ease-out'}  w-full bg-blue-300 transition-[height] duration-300`}
></div>

{@render children?.()}

<style lang="postcss">
	:global(body) {
		@apply bg-stone-900;
	}
	.myclass {
	}
</style>
