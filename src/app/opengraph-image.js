import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { person, site } from '../config/site';
import { profile } from '../data/profile';

export const alt = `${profile.name}, ${person.jobTitle} at ${person.employer.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/* The picture of link previews. It has no stylesheet, so the colours of `tokens.css` are repeated here. */
const color = { bg: '#f3f0e9', text: '#131210', muted: '#5d584f', accent: '#ff4d1c' };

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public', site.photo.path), 'base64');

  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: color.bg }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
            padding: '64px 56px 60px 72px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, color: color.muted }}>
            <div style={{ width: 52, height: 4, marginRight: 20, background: color.accent }} />
            {new URL(site.url).host.replace('www.', '')}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', color: color.text }}>
            <div style={{ fontSize: 132, lineHeight: 0.95, letterSpacing: -7 }}>
              {profile.firstName}
            </div>
            <div style={{ display: 'flex', fontSize: 132, lineHeight: 0.95, letterSpacing: -7 }}>
              {profile.lastName}
              <span style={{ color: color.accent }}>.</span>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 34 }}>
            <div style={{ color: color.text }}>
              {`${person.jobTitle} at ${person.employer.name}`}
            </div>
            <div style={{ marginTop: 8, color: color.muted }}>
              React · TypeScript · Next.js · Node.js
            </div>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- this is drawn to a PNG, not a page */}
        <img
          src={`data:image/jpeg;base64,${photo}`}
          alt=""
          width={472}
          height={630}
          style={{ objectFit: 'cover' }}
        />
      </div>
    ),
    size
  );
}
