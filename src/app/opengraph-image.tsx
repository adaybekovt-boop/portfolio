import { ImageResponse } from 'next/og';

export const alt = 'Tamirlan Adaybekov — Software Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0a0a0a',
          color: '#f4f4f0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#8b8b85',
            textTransform: 'lowercase',
            letterSpacing: 2,
          }}
        >
          <span>tamer.dev</span>
          <span>software engineer</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 124,
              lineHeight: 1,
              letterSpacing: -3,
              fontWeight: 500,
              display: 'flex',
            }}
          >
            Tamirlan
          </div>
          <div
            style={{
              fontSize: 124,
              lineHeight: 1,
              letterSpacing: -3,
              fontWeight: 500,
              display: 'flex',
            }}
          >
            Adaybekov
            <span
              style={{
                width: 60,
                height: 110,
                background: '#ff4500',
                marginLeft: 14,
                marginTop: 4,
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 22,
            color: '#8b8b85',
            textTransform: 'lowercase',
            letterSpacing: 2,
          }}
        >
          <span>aktobe, kazakhstan</span>
          <span>github.com/adaybekovt-boop</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
