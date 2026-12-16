// All the site's content lives here. Edit this file when Carol sends her real details.

export const BRAND = 'Petopia';
export const BRAND_FULL = 'Petopia Dog Behaviour & Training';

// TODO client: Carol's real WhatsApp number (international format, digits only).
export const WHATSAPP_NUMBER = '447000000000';
export const DEFAULT_MESSAGE = "Hi Carol! I'd love to know more about how you could help my dog.";

export function waLink(text = DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const HOURS = 'Mon–Fri, 9am–5:30pm';
export const AREA = 'Norwich and nearby';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const HERO = {
  badge: '5.0 rated · 9+ happy dogs helped',
  title: 'Helping your dog feel calm, confident and understood',
  text: 'Behaviour support, training and training walks for dogs in Norwich. Force-free, one-to-one and at your dog’s pace, so everyday life gets easier for both of you.',
  primary: 'Chat on WhatsApp',
  secondary: 'See how it works',
  note: 'Patience first, always',
  // TODO photo: replace with Carol's own photograph of a walk or session.
  image: { src: '/img/hero-1920.jpg', srcSet: '/img/hero-960.jpg 960w, /img/hero-1920.jpg 1920w', alt: 'A happy ginger dog looking up during a walk on an autumn path' },
};

export const ABOUT = {
  title: 'Hi, I’m Carol, and I help dogs and their people understand each other',
  paragraphs: [
    'Most of the dogs I meet aren’t “naughty”. They’re worried, overwhelmed or still learning what we’d like them to do. My job is to find out why your dog does what they do, and then help you change it together.',
    'I use kind, science-based methods that build trust between you and your dog. You get clear steps to follow at home, rewards your dog will work for, and me on hand while you practise. No shouting, no harsh equipment, no quick fixes.',
  ],
  signature: 'Carol',
  // TODO photo: Carol with a dog (her own photograph).
  image: { src: '/img/about.jpg', alt: 'A calm ginger dog sitting among autumn heather, looking at the camera' },
  // TODO client: confirm years of experience and qualifications.
  highlights: [
    { icon: 'award', title: 'Years of hands-on experience', text: 'Anxious, reactive, fearful and young dogs, and the owners who love them.' },
    { icon: 'leaf', title: 'Science-based, force-free', text: 'Reward-based methods grounded in how dogs learn. Never punishment.' },
    { icon: 'paw', title: 'A plan for your dog', text: 'Built around your dog’s personality, history and the home they live in.' },
  ],
};

export const SERVICES_INTRO = 'Three ways to work together. Not sure which fits? Send me a message and we’ll work it out.';

export const SERVICES = [
  {
    id: 'consultations',
    icon: 'heart',
    title: 'Behaviour Consultations',
    text: 'For anxiety, reactivity, fear or aggression. We start with a full assessment of your dog, then I build a personalised plan and support you through it.',
    message: "Hi Carol! I'd love to know more about Behaviour Consultations for my dog.",
  },
  {
    id: 'obedience',
    icon: 'paw',
    title: 'Basic Obedience Training',
    text: 'The essentials that make daily life easier: recall, loose-lead walking, focus and settling, taught with patience and plenty of rewards.',
    message: "Hi Carol! I'd love to know more about Basic Obedience Training for my dog.",
  },
  {
    id: 'walking',
    icon: 'walk',
    title: 'Dog Walking with Training',
    text: 'More than a walk. Each outing reinforces the behaviours we’re working on, so your dog keeps progressing between sessions.',
    message: "Hi Carol! I'd love to know more about Dog Walking with Training.",
  },
];

export const STEPS = [
  { title: 'Say hello', text: 'Message me on WhatsApp and tell me a little about your dog.' },
  { title: 'We meet', text: 'I get to know your dog and see what’s going on day to day.' },
  { title: 'Your plan', text: 'Clear, kind steps to follow, with me supporting you along the way.' },
];

export const WHY = {
  title: 'Why owners choose Petopia',
  text: 'Changing behaviour takes time and trust. Here’s how I make sure you and your dog get both.',
  // TODO photo: a real walk with Carol.
  image: { src: '/img/walk.jpg', alt: 'A smiling black and white dog walking on a lead beside its owner' },
  points: [
    { icon: 'user', title: 'Patient, one-to-one approach', text: 'Just you, your dog and me, in sessions that move at your dog’s pace.' },
    { icon: 'book', title: 'Science-based, force-free methods', text: 'Kind techniques backed by research on how dogs learn and feel.' },
    { icon: 'support', title: 'Ongoing support, not a single session', text: 'Follow-ups and messages in between, so you’re never left guessing.' },
    { icon: 'calendar', title: 'Flexible scheduling', text: 'Sessions planned around your routine and what suits your dog best.' },
  ],
};

export const TESTIMONIALS_INTRO = 'A 5.0 rating from every owner who has left a review so far.';

// Paraphrased from real reviews (never quoted word for word). TODO client: confirm or swap.
export const TESTIMONIALS = [
  {
    quote: 'Carol was so patient with us. After a few sessions our dog was noticeably calmer on walks, and honestly, so was I.',
    author: 'Happy dog owner',
  },
  {
    quote: 'She took the time to understand why our dog was reacting, not just what he was doing. For the first time we have a plan that works for our family.',
    author: 'Dog owner in Norwich',
  },
  {
    quote: 'Kind, attentive and full of practical advice. We feel far more confident handling him now, and he’s a much happier dog.',
    author: 'Petopia client',
  },
];

export const CONTACT = {
  title: 'Ready to help your dog feel their best?',
  text: 'Tell me a little about your dog and what’s been going on. I’ll reply personally and we can work out the best next step together.',
  button: 'Message Carol on WhatsApp',
  // TODO photo: Carol's own photograph.
  image: { src: '/img/calm.jpg', alt: 'A relaxed golden retriever lying in a meadow full of daisies' },
};

export const FOOTER = {
  line: 'Force-free behaviour support and training for dogs and their people in Norwich.',
  credits: 'Photos: Unsplash',
};
