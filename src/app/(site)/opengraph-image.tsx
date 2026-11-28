import { ImageResponse } from 'next/og'
import { getProfile } from '@/lib/site'

export const alt = 'Hamish Hill, GTM Technology & AI Leader'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const profile = await getProfile()
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#f6f3ee',
          color: '#16181d',
          fontFamily: 'serif',
        }}
      >
        <div style={{ fontSize: 28, color: '#0f5c4d', letterSpacing: 4, textTransform: 'uppercase' }}>{profile?.name || 'Hamish Hill'}</div>
        <div style={{ fontSize: 76, marginTop: 24, lineHeight: 1.1 }}>{profile?.headline || 'GTM Technology & AI Leader'}</div>
        <div style={{ fontSize: 30, marginTop: 32, color: '#545b66', fontFamily: 'sans-serif', maxWidth: 960 }}>{profile?.valueProposition || ''}</div>
      </div>
    ),
    size,
  )
}
