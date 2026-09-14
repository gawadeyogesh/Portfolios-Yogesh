import { person, sameAs, siteDescription, siteUrl } from '@/lib/site'

/**
 * JSON-LD structured data.
 *
 * The `Person` block with `sameAs` is what lets Google connect this site to
 * your GitHub and LinkedIn profiles, so a search for your name can surface all
 * of them together rather than as unrelated results.
 */
const StructuredData = () => {
  const personSchema = {
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: person.name,
    alternateName: [person.fullName, 'Gavade Yogesh'],
    givenName: person.firstName,
    familyName: person.lastName,
    url: siteUrl,
    image: {
      '@type': 'ImageObject',
      url: person.image,
      caption: person.name,
    },
    jobTitle: person.jobTitle,
    description: siteDescription,
    email: `mailto:${person.email}`,
    telephone: person.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: person.city,
      addressRegion: person.region,
      addressCountry: 'IN',
    },
    worksFor: {
      '@type': 'Organization',
      name: person.employer,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: person.university,
    },
    nationality: { '@type': 'Country', name: person.country },
    knowsAbout: [
      'Artificial Intelligence',
      'Machine Learning',
      'Computer Vision',
      'Deep Learning',
      'Convolutional Neural Networks',
      'Generative Adversarial Networks',
      'Reinforcement Learning',
      'Full Stack Development',
      'Backend Development',
      'Java',
      'Python',
      'SQL',
      'Next.js',
      'React',
      'Node.js',
      'Research and Development',
      'Patent Drafting',
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certificate',
        name: 'NPTEL Java Gold Medalist (Top 2% of 16,000+ participants)',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certificate',
        name: 'Introduction to Machine Learning — IIT Madras (NPTEL)',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certificate',
        name: 'Oracle Cloud Infrastructure AI Foundations Associate',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'certificate',
        name: 'Oracle Cloud Infrastructure Generative AI Professional',
      },
    ],
    sameAs,
  }

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: `${person.name} — Portfolio`,
    description: siteDescription,
    inLanguage: 'en',
    publisher: { '@id': `${siteUrl}/#person` },
  }

  const profilePageSchema = {
    '@type': 'ProfilePage',
    '@id': `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: `${person.name} — ${person.jobTitle}`,
    isPartOf: { '@id': `${siteUrl}/#website` },
    about: { '@id': `${siteUrl}/#person` },
    mainEntity: { '@id': `${siteUrl}/#person` },
  }

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [personSchema, websiteSchema, profilePageSchema],
  }

  return (
    <script
      type="application/ld+json"
      // Content is fully static and built from our own config, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  )
}

export default StructuredData
