import { absoluteUrl, site } from '../config/site';

/** The site is built on every push, so the time of the build is when it last changed. */
export default function sitemap() {
  return [
    {
      url: absoluteUrl('/'),
      lastModified: new Date(),
      images: [absoluteUrl(site.photo.path)],
    },
  ];
}
