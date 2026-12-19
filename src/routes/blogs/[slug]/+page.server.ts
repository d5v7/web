import { fetchPosts } from '#lib/server/medium';
import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, params }) => {
	try {
		const posts = await fetchPosts(fetch);
		const post = posts.find((p) => p.slug === params.slug || p.legacySlug === params.slug);
		if (!post) error(404, 'Post not found');
		if (post.slug !== params.slug) redirect(308, `/blogs/${encodeURIComponent(post.slug)}`);
		return { post };
	} catch (err: unknown) {
		// Re-throw SvelteKit errors and redirects.
		if (err && typeof err === 'object' && 'status' in err) throw err;
		console.error('[blog slug] error:', err);
		error(500, 'Could not load post.');
	}
};
