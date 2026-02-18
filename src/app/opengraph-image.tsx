import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'InstSecInvest - Institutional Securities & Investment Platform';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 60,
          background: 'linear-gradient(to bottom right, #0f172a, #1e293b)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: 40,
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              background: 'linear-gradient(to bottom right, #2563eb, #1d4ed8)',
              borderRadius: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 24,
              fontSize: 40,
              fontWeight: 'bold',
            }}
          >
            ISI
          </div>
          <span style={{ fontSize: 72, fontWeight: 'bold' }}>InstSecInvest</span>
        </div>
        <div style={{ fontSize: 32, color: '#94a3b8' }}>
          Institutional Securities & Investment Platform
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
