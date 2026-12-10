export interface PostFrontmatter {
	title: string;
	description?: string;
	pubDate: string | Date;
	author?: string;
	tags?: string[];
}

export interface Post {
	frontmatter: PostFrontmatter;
	url: string;
}

/** All Markdown posts in src/pages/blog/, newest first. Pass `limit` to get only the latest N. */
export function getPosts(limit?: number): Post[] {
	const posts = Object.values(
		import.meta.glob<Post>('../pages/blog/*.md', { eager: true }),
	).sort(
		(a, b) =>
			new Date(b.frontmatter.pubDate).getTime() - new Date(a.frontmatter.pubDate).getTime(),
	);
	return limit === undefined ? posts : posts.slice(0, limit);
}

export function formatDate(date: string | Date, month: 'short' | 'long' = 'short'): string {
	return new Date(date).toLocaleDateString('en-US', {
		year: 'numeric',
		month,
		day: 'numeric',
		timeZone: 'UTC',
	});
}

export function isoDate(date: string | Date): string {
	return new Date(date).toISOString();
}
