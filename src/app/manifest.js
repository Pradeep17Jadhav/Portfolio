import { site } from '../config/site';
import { profile } from '../data/profile';

export default function manifest() {
  return {
    name: site.title,
    short_name: profile.name,
    description: site.description,
    start_url: '/',
    display: 'browser',
    theme_color: site.themeColor.light,
    background_color: site.themeColor.light,
    icons: [192, 512].map((size) => ({
      src: `/images/icon-${size}.png`,
      type: 'image/png',
      sizes: `${size}x${size}`,
    })),
  };
}
