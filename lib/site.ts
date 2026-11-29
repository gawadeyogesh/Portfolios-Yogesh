/**
 * Central site metadata. Everything SEO-related reads from here so there is
 * exactly one place to update when the domain or a profile link changes.
 *
 * IMPORTANT: set NEXT_PUBLIC_SITE_URL in Vercel (Settings -> Environment
 * Variables) to your real production URL. Canonical tags, the sitemap and
 * social preview images are all built from it, and a wrong value tells Google
 * to index a domain that does not exist.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolios-yogesh-f4l7.vercel.app'
).replace(/\/$/, '')

export const person = {
  name: 'Yogesh Gavade',
  fullName: 'Gavade Yogesh Savita Mayappa',
  firstName: 'Yogesh',
  lastName: 'Gavade',
  jobTitle: 'AI/ML & R&D Professional',
  headline: 'AI/ML & R&D Professional | Software & Full Stack Development',
  email: 'yogeshgawade798@gmail.com',
  /** Inbox that receives contact-form messages (via Web3Forms). */
  contactInbox: 'gavade.nextgen@gmail.com',
  phone: '+91-7020380723',
  city: 'Solapur',
  region: 'Maharashtra',
  country: 'India',
  employer: 'Ajinkya Chemtech Private Limited',
  university: 'Tatyasaheb Kore Institute of Engineering and Technology',
  image: `${siteUrl}/profile.jpeg`,
} as const

/**
 * Web3Forms access key for the contact form. It is tied to person.contactInbox
 * and is meant to be public (it can only send mail *to* that inbox).
 * Manage it at https://web3forms.com.
 */
export const web3formsKey = 'a2ff8492-11f2-4427-ba1a-cb951f34b596'

/**
 * `sameAs` is the field Google uses to link this site to your other profiles.
 * Every URL here must be a real, live profile — a dead link weakens the match.
 */
export const socialLinks = {
  github: 'https://github.com/gawadeyogesh',
  linkedin: 'https://linkedin.com/in/yogesh-gavade-a08390260',
  leetcode: 'https://leetcode.com/u/yogeshgawade798/',
} as const

export const sameAs: string[] = Object.values(socialLinks)

export const siteDescription =
  'Yogesh Gavade — AI/ML & R&D Professional specialising in Computer Vision, ' +
  'Machine Learning and Full Stack Development. Published Indian Utility Patent ' +
  'holder and NPTEL Java Gold Medalist (top 2%). Java, Python, SQL, Next.js.'

export const siteKeywords = [
  'Yogesh Gavade',
  'Gavade Yogesh',
  'AI ML Engineer India',
  'Machine Learning Engineer',
  'Computer Vision Engineer',
  'R&D Professional',
  'Full Stack Developer',
  'Backend Developer',
  'Next.js Developer',
  'Python Developer',
  'Java Developer',
  'Patent Author',
  'NPTEL Java Gold Medalist',
  'Solapur Developer',
  'Portfolio',
]

/** Every indexable route, used to build the sitemap. */
export const routes = [
  { path: '/', priority: 1.0, changeFrequency: 'monthly' as const },
  { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/education', priority: 0.8, changeFrequency: 'yearly' as const },
  { path: '/skills', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/projects', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/experience', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/patents', priority: 0.8, changeFrequency: 'yearly' as const },
  { path: '/certifications', priority: 0.7, changeFrequency: 'yearly' as const },
  { path: '/contact', priority: 0.7, changeFrequency: 'yearly' as const },
]
