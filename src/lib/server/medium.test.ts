import { describe, expect, it } from 'vitest';
import { fetchPosts } from './medium';
import { load } from '../../routes/blogs/[slug]/+page.server';

function feed(...slugs: string[]): typeof fetch {
	const items = slugs.map((slug) => `<item><title>Article</title><link>https://example.medium.com/${slug}?source=rss</link><content:encoded><![CDATA[<p>Article text</p>]]></content:encoded></item>`).join('');
	return (async () => new Response(`<rss><channel>${items}</channel></rss>`)) as typeof fetch;
}

describe('Medium blog URLs', () => {
	it('removes the Medium identifier while retaining the old slug', async () => {
		const [post] = await fetchPosts(feed('my-article-08e06ad382de'));
		expect(post.slug).toBe('my-article');
		expect(post.legacySlug).toBe('my-article-08e06ad382de');
	});

	it('keeps distinct URLs when cleaned slugs collide', async () => {
		const posts = await fetchPosts(feed('my-article-08e06ad382de', 'my-article-123456abcdef'));
		expect(posts.map((post) => post.slug)).toEqual(['my-article-08e06ad382de', 'my-article-123456abcdef']);
	});

	it('uses the feed GUID to remove shorter Medium identifiers', async () => {
		const fetch = (async () => new Response('<rss><item><link>https://example.medium.com/article-abc123</link><guid isPermaLink="false">https://medium.com/p/abc123</guid></item></rss>')) as typeof globalThis.fetch;
		const [post] = await fetchPosts(fetch);
		expect(post.slug).toBe('article');
	});

	it('redirects old URLs and serves clean URLs', async () => {
		const fetch = feed('my-article-08e06ad382de');
		const event = (slug: string) => ({ fetch, params: { slug } }) as Parameters<typeof load>[0];
		await expect(load(event('my-article-08e06ad382de'))).rejects.toMatchObject({ status: 308, location: '/blogs/my-article' });
		await expect(load(event('my-article'))).resolves.toMatchObject({ post: { slug: 'my-article' } });
		await expect(load(event('missing'))).rejects.toMatchObject({ status: 404 });
	});
});
