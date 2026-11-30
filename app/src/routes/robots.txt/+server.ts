import { absoluteUrl } from '$lib/seo';

// Built once at build time, like the sitemap, so both point at the same origin.
export const prerender = true;

export function GET() {
	return new Response(
		`# allow crawling everything by default\nUser-agent: *\nDisallow:\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`,
		{ headers: { 'content-type': 'text/plain; charset=utf-8' } }
	);
}
