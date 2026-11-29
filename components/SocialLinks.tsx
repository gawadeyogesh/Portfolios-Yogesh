import { person, socialLinks } from '@/lib/site'

export const socials = [
  { label: 'Email', href: `mailto:${person.email}` },
  { label: 'LinkedIn', href: socialLinks.linkedin },
  { label: 'GitHub', href: socialLinks.github },
  { label: 'LeetCode', href: socialLinks.leetcode },
]

/** Plain text link row, separated by dots. */
export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm ${className}`}>
      {socials.map((s, i) => (
        <span key={s.label} className="flex items-center gap-4">
          <a
            href={s.href}
            target={s.href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-accent"
          >
            {s.label}
          </a>
          {i < socials.length - 1 && <span className="text-border" aria-hidden>·</span>}
        </span>
      ))}
    </div>
  )
}
