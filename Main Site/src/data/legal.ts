import type { LegalDoc } from '@/types/content'

// TODO: all legal text below is placeholder structure only. It MUST be written and
// approved by Diplopharma's legal and regulatory teams before launch.

export const legalDocs: LegalDoc[] = [
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    updated: '[DATE]',
    intro:
      'This policy explains how Diplo Pharma International collects, uses and protects personal information when you use this website or contact us.',
    sections: [
      {
        heading: 'Who we are',
        body: ['[Legal entity name, registered address and data protection officer contact.]'],
      },
      {
        heading: 'Information we collect',
        body: [
          'Information you give us through forms, such as your name, email address and message.',
          'Technical information such as device type and pages visited, only where you have agreed to analytics cookies.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'To respond to enquiries, process safety reports, manage job applications and improve this website.',
        ],
      },
      {
        heading: 'Adverse event reports',
        body: ['[Describe the legal basis and retention for pharmacovigilance data.]'],
      },
      {
        heading: 'Your rights',
        body: [
          '[Describe access, correction, deletion and objection rights and how to exercise them.]',
        ],
      },
      { heading: 'Contact', body: ['[Privacy contact email and postal address.]'] },
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Use',
    updated: '[DATE]',
    intro: 'These terms govern your use of this website. Please read them carefully.',
    sections: [
      {
        heading: 'Information only',
        body: ['Content on this site is for general information and is not medical advice.'],
      },
      {
        heading: 'Intellectual property',
        body: ['[Ownership of content, trademarks and permitted use.]'],
      },
      { heading: 'Links to other sites', body: ['[Responsibility for third-party websites.]'] },
      { heading: 'Liability', body: ['[Limitation of liability wording approved by legal.]'] },
      { heading: 'Governing law', body: ['[Jurisdiction.]'] },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Policy',
    updated: '[DATE]',
    intro:
      'We use a small number of cookies to make this site work and, with your consent, to understand how it is used.',
    sections: [
      {
        heading: 'Strictly necessary',
        body: [
          'Remember your cookie choices and keep the site secure. These cannot be switched off.',
        ],
      },
      {
        heading: 'Analytics (optional)',
        body: [
          'Help us understand which pages are useful. Loaded only if you accept analytics cookies.',
        ],
      },
      {
        heading: 'Changing your choice',
        body: [
          'Use the “Cookie settings” link in the footer at any time to update your preferences.',
        ],
      },
    ],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility Statement',
    updated: '[DATE]',
    intro:
      'Diplo Pharma International wants everyone to be able to use this website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.',
    sections: [
      {
        heading: 'What we do',
        body: [
          'Every page can be used with a keyboard, has a logical heading structure and supports screen readers.',
          'We respect your system’s reduced-motion setting and turn off non-essential animation.',
        ],
      },
      { heading: 'Known limitations', body: ['[List any known issues and planned fixes.]'] },
      {
        heading: 'Feedback',
        body: [
          'If you find something hard to use, please tell us through our Contact page and we will respond within five working days.',
        ],
      },
    ],
  },
]

export const getLegalDoc = (slug: LegalDoc['slug']): LegalDoc =>
  legalDocs.find((doc) => doc.slug === slug) ?? legalDocs[0]
