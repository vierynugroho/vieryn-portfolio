import { ImageResponse } from 'next/server';
import { EXPERIENCE_YEARS } from '@/lib/seo';

// Gambar pratinjau saat link dibagikan (LinkedIn, WhatsApp, X, dll)
export const alt =
  'Viery Nugroho · Fullstack Web Developer & Backend Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const tags = ['Go', 'Node.js', 'TypeScript', 'Next.js', 'PostgreSQL'];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#080809',
          backgroundImage:
            'radial-gradient(circle at 15% 10%, rgba(99,102,241,0.45), transparent 45%), radial-gradient(circle at 90% 70%, rgba(16,185,129,0.35), transparent 45%)',
          color: 'white',
          fontFamily: 'sans-serif'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 20px',
              borderRadius: 999,
              border: '2px solid rgba(16,185,129,0.6)',
              backgroundColor: 'rgba(16,185,129,0.12)',
              color: '#6ee7b7',
              fontSize: 26
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: '#34d399'
              }}
            />
            Open to work
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
            Viery Nugroho
          </div>
          <div style={{ fontSize: 44, color: '#c7d2fe', marginTop: 8 }}>
            Fullstack Web Developer · Backend Developer
          </div>
          <div style={{ fontSize: 30, color: '#a1a1aa', marginTop: 20 }}>
            {`${EXPERIENCE_YEARS}+ years building APIs and web apps · Remote or on-site`}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: 'flex',
                  padding: '8px 18px',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.18)',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  fontSize: 24,
                  color: '#e4e4e7'
                }}
              >
                {tag}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, color: '#a1a1aa' }}>
            vierynugroho.vercel.app
          </div>
        </div>
      </div>
    ),
    size
  );
}
