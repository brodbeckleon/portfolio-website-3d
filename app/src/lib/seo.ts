import * as publicEnv from '$env/static/public';

/**
 * Search engines only ever see the site in the base language: the locale
 * lives in a cookie, and crawlers come without one. So every URL has one
 * canonical form, and the absolute links in the head, the sitemap, robots.txt
 * and the structured data are all built from this origin.
 *
 * Set PUBLIC_SITE_URL at build time to override it; it is read statically, so
 * it is inlined into the build. Without it, the production domain is used.
 * Paths never end in a slash (SvelteKit's default trailingSlash: 'never'
 * redirects /it/ to /it), so canonical URLs carry none, except for the root.
 */
const DEFAULT_SITE_URL = 'https://www.leonbrodbeck.com';

// A namespace import, because $env/static/public has no export at all for a
// variable that is not set, and a named import of it would fail the build.
const envSiteUrl = (publicEnv as Record<string, string | undefined>).PUBLIC_SITE_URL?.trim();

export const SITE_URL = new URL(envSiteUrl || DEFAULT_SITE_URL).origin;

/** The full name, as the wordmark shows it. */
export const PERSON_NAME = 'Léon Brodbeck';

/** Profiles that are the same person, so Google can tie them to this site. */
export const PROFILES = [
	'https://github.com/brodbeckleon',
	'https://www.instagram.com/leon.brodbeck/',
	'https://www.youtube.com/@leon.brodbeck',
	'https://www.linkedin.com/in/léon-brodbeck-b71786240/'
];

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_URL).href;
}

/**
 * schema.org data for the homepage, the page a name search should land on:
 * the Person, and the WebSite whose name Google shows above the result. On a
 * shared host like vercel.app it otherwise falls back to the host's name.
 */
export function homeJsonLd(description: string): string {
	const person = {
		'@type': 'Person',
		'@id': absoluteUrl('/#person'),
		name: PERSON_NAME,
		alternateName: 'Leon Brodbeck',
		givenName: 'Léon',
		familyName: 'Brodbeck',
		url: absoluteUrl('/'),
		image: absoluteUrl('/og-image.jpg'),
		description,
		jobTitle: 'Full-Stack Developer',
		knowsAbout: ['Software development', 'Web development', 'Photography'],
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Zurich',
			addressCountry: 'CH'
		},
		sameAs: PROFILES
	};
	const website = {
		'@type': 'WebSite',
		name: PERSON_NAME,
		alternateName: 'Leon Brodbeck',
		url: absoluteUrl('/'),
		author: { '@id': person['@id'] }
	};
	const data = { '@context': 'https://schema.org', '@graph': [website, person] };
	// A "</script>" inside a string would close the tag early.
	return JSON.stringify(data).replace(/</g, '\\u003c');
}
