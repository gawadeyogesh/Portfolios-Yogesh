import { ImageResponse } from 'next/og'
import { person, socialLinks } from '@/lib/site'

export const runtime = 'edge'

export const alt = `${person.name} — ${person.jobTitle}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * The card shown when the site is shared on LinkedIn, X, WhatsApp or Slack.
 * Rendered on demand at the edge, so there is no image file to keep in sync.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #ffffff 0%, #eff6ff 60%, #dbeafe 100%)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: 26,
            fontWeight: 600,
            color: '#0284c7',
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: '#22c55e',
            }}
          />
          Open to Opportunities
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 82,
            fontWeight: 800,
            color: '#0f172a',
            marginTop: 28,
            letterSpacing: '-0.02em',
          }}
        >
          {person.name}
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 44,
            fontWeight: 700,
            color: '#0369a1',
            marginTop: 12,
          }}
        >
          {person.jobTitle}
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 30,
            color: '#475569',
            marginTop: 24,
          }}
        >
          Computer Vision · Machine Learning · Full Stack
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 26,
            color: '#15803d',
            marginTop: 16,
            fontWeight: 600,
          }}
        >
          Published Indian Utility Patent · NPTEL Java Gold Medalist
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 'auto',
            fontSize: 24,
            color: '#64748b',
          }}
        >
          {socialLinks.github.replace('https://', '')}
        </div>
      </div>
    ),
    size
  )
}
