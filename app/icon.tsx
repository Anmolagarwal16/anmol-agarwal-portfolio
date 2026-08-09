import { ImageResponse } from 'next/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#080B0F',
          borderRadius: 14,
          fontFamily: 'sans-serif',
          fontWeight: 700,
          fontSize: 28,
          color: '#5EEAD4',
        }}
      >
        AA
      </div>
    ),
    { ...size }
  );
}
