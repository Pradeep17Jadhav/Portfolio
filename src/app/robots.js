import { absoluteUrl } from '../config/site';

/** Every crawler is welcome, those of search engines and of AI assistants alike. */
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
