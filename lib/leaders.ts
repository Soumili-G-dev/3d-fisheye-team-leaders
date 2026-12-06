export type Leader = {
  id: string
  name: string
  designation: string
  domain: string
  bio: string
  image: string
  socials: {
    linkedin?: string
    instagram?: string
  }
}

// Replace these placeholder profiles with real names, photographs, and links.
export const leaders: Leader[] = [
  {
    id: 'debasmita-saha',
    name: 'Debasmita Saha',
    designation: 'Co-Convenor',
    domain: 'Management & Operations',
    bio: 'Keeps every moving part in sync, from event logistics to cross-team planning, so ideas leave the whiteboard and actually ship.',
    image: '/leaders/leader-1.png',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    designation: 'Technical Lead',
    domain: 'Web & Cloud Engineering',
    bio: 'Architects the platforms behind our projects and mentors new developers through their first production deployments.',
    image: '/leaders/leader-2-street.jpg',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
  {
    id: 'rohan-das',
    name: 'Rohan Das',
    designation: 'Creative Lead',
    domain: 'Design & Media',
    bio: 'Shapes the visual identity of every launch, directing motion, photography, and sound for the community.',
    image: '/leaders/leader-3.png',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
  {
    id: 'ananya-roy',
    name: 'Ananya Roy',
    designation: 'Convenor',
    domain: 'Strategy & Vision',
    bio: 'Sets the long-term direction of the organisation and builds partnerships that open doors for every member.',
    image: '/leaders/leader-4.png',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
  {
    id: 'kabir-sen',
    name: 'Kabir Sen',
    designation: 'Research Lead',
    domain: 'AI & Machine Learning',
    bio: 'Leads our research circles, turning papers into prototypes and prototypes into published work.',
    image: '/leaders/leader-5.png',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
  {
    id: 'ishita-ghosh',
    name: 'Ishita Ghosh',
    designation: 'Outreach Lead',
    domain: 'Community & Partnerships',
    bio: 'Grows our community beyond campus through workshops, hackathons, and collaborations with industry.',
    image: '/leaders/leader-6.png',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
  {
    id: 'vikram-bose',
    name: 'Vikram Bose',
    designation: 'Security Lead',
    domain: 'Cybersecurity',
    bio: 'Runs capture-the-flag training and keeps our infrastructure hardened, audited, and resilient.',
    image: '/leaders/leader-7.png',
    socials: { linkedin: 'https://www.linkedin.com/', instagram: 'https://www.instagram.com/' },
  },
]
