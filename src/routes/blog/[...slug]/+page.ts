import type { PageLoad } from "../[slug]/$types";

export const load: PageLoad = async ({ params }) => {

  const slug = params.slug;

  let post;
  try {
    post = await import(`/src/lib/posts/${slug}.md`);
  } catch (_) {
    throw new Error(`Post not found: ${slug}`)
  }


  return {
    component: post.default,
    metadata: post.metadata ?? {}
  };
}
