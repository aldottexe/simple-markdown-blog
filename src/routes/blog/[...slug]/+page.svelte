<script lang="ts">
	import type { PageProps } from '../$types';

	const { data }: PageProps = $props();
	const Post = data.component;
</script>

<div class="prose p-10 prose-stone prose-invert">
	<Post />
</div>
