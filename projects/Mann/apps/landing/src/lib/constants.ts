export const SITE = {
  name: 'mann',
  tagline: 'Music is free. Artists deserve more.',
  description:
    'Listen to music for free. Support independent artists directly. A creator-first music economy built for India.',
} as const;

export const NAV_LINKS = [
  { href: '/#experience', label: 'Discover' },
  { href: '/#support', label: 'Pricing' },
  { href: '/#create', label: 'Create' },
  { href: '/about', label: 'About' },
] as const;

export const FEATURED_TRACK = {
  title: 'Midnight Drive',
  artist: 'Arjun',
  streams: '50K',
  gradient: 'from-violet-900 via-purple-800 to-indigo-900',
} as const;

export const EXPERIENCE_TABS = ['For You', 'Rising', 'New This Week', 'Best 100'] as const;

export const FEATURED_TRACKS = [
  { title: 'Midnight Drive', artist: 'Arjun', supporters: '2.4K', gradient: 'from-violet-800 to-purple-950' },
  { title: 'Bombay Bounce', artist: 'Sameer Sen', supporters: '1.8K', gradient: 'from-amber-700 to-orange-950' },
  { title: 'Sufi Chill', artist: 'Kabir Nath', supporters: '3.1K', gradient: 'from-teal-800 to-emerald-950' },
  { title: 'Neon Raga', artist: 'Lokesh & The Vibes', supporters: '920', gradient: 'from-rose-800 to-pink-950' },
] as const;

export const UNDERGROUND_ARTISTS = [
  {
    name: 'Zoya Khan',
    location: 'Bangalore',
    growth: '+42%',
    quote: 'Mann gave me fans who actually pay attention — not just streams.',
    gradient: 'from-pink-600 to-rose-900',
  },
  {
    name: 'Parikrama Live',
    location: 'Delhi',
    growth: '+31%',
    quote: 'Direct support changed how I think about making music.',
    gradient: 'from-blue-600 to-indigo-900',
  },
  {
    name: 'Kabeer Raute',
    location: 'Shillong',
    growth: '+28%',
    quote: 'Finally a platform that puts artists first, not algorithms.',
    gradient: 'from-emerald-600 to-teal-900',
  },
] as const;

export const SUPPORT_AMOUNTS = [10, 20, 50, 100] as const;

export const FLYWHEEL_STEPS = [
  { num: '1', title: 'Create', description: 'AI-assisted studio tools help you go from idea to track.' },
  { num: '2', title: 'Publish', description: 'Upload and publish directly — you own your music.' },
  { num: '3', title: 'Discover', description: 'Community-driven discovery, not pay-to-win rankings.' },
  { num: '4', title: 'Support', description: 'Fans send tips directly via UPI — transparent split.' },
  { num: '5', title: 'Earn', description: '95% of support goes straight to the artist.' },
] as const;

export const ARTIST_FEATURES = [
  { title: 'Upload & publish', description: 'Share your music in minutes, not weeks.' },
  { title: 'Grow your audience', description: 'Discovery built for emerging artists, not catalogues.' },
  { title: 'Earn directly', description: '95% of fan support goes straight to you.' },
  { title: 'Own your fans', description: 'Direct relationships, not just streaming stats.' },
] as const;

export const AI_FEATURES = [
  '100% Artist Owned',
  'Instant Stem Separation',
  'Cross-Export to Any Platform',
] as const;

export const FOOTER_LINKS = {
  company: [
    { href: '/about', label: 'About Us' },
    { href: '/artists', label: 'Creators' },
    { href: '/privacy', label: 'Privacy Policy' },
  ],
  legal: [
    { href: '/terms', label: 'Terms of Service' },
    { href: '/waitlist', label: 'Support' },
  ],
} as const;
