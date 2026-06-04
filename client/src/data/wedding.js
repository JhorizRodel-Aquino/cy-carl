// All editable wedding content lives here. Update text, names, dates, and bank
// details in this one file — the rest of the site reads from it.

export const couple = {
  groom: {
    name: 'Carl Richnald Villanueva Solis',
    short: 'Carl',
    intro:
      'A steady heart and a quick laugh — the one who makes ordinary days feel like an adventure.',
    photo: '/images/groom.jpg',
  },
  bride: {
    name: 'Cyrielle Tibayan Lorio',
    short: 'Cyrielle',
    intro:
      'Warm, thoughtful, and endlessly kind — the soul who turns any house into a home.',
    photo: '/images/bride.jpg',
  },
  hashtag: '#CarlMeetsCyrielle',
};

export const event = {
  // Wedding day: November 26, 2026, 1:00 PM
  date: '2026-11-26T13:00:00+08:00',
  dateLabel: 'November 26, 2026',
  startTime: '1:00 PM',
  rsvpDeadline: 'October 27, 2026',
  ceremony: { name: 'Chapel on the Hill', location: 'Tagaytay' },
  reception: { name: 'Windsong', location: 'Tagaytay' },
};

export const story = [
  {
    title: 'Once upon a time',
    text: 'Two paths crossed when neither was looking for forever — just a hello that somehow never ended.',
  },
  {
    title: 'The in-between',
    text: 'Late-night talks, shared umbrellas, inside jokes, and a hundred small moments that quietly added up to love.',
  },
  {
    title: 'The question',
    text: 'One nervous knee, one ring, one teary yes — and the beginning of the best chapter yet.',
  },
  {
    title: 'Happily ever after',
    text: 'Now we gather everyone we love to turn our once-upon-a-time into always. And so, the story continues…',
  },
];

export const timeline = [
  { time: '2:00 PM', label: 'Wedding Ceremony' },
  { time: '4:30 PM', label: 'Cocktail Hour' },
  { time: '6:30 PM', label: 'First Dance' },
  { time: '7:30 PM', label: 'Dinner' },
  { time: '9:00 PM', label: 'After Party' },
];

// Dress code as "paper dolls" — each role with its allowed colors.
export const dressCode = [
  {
    role: 'Men',
    type: 'masc',
    note: 'Barong + black pants',
    colors: [{ hex: '#1A1A1A', name: 'Black pants' }],
    barong: true,
  },
  {
    role: 'Mothers of the Bride',
    type: 'femme',
    note: 'Dress in earthy browns',
    colors: [
      { hex: '#6c3f2e', name: 'Brown' },
      { hex: '#734f3d', name: 'Gray Brown' },
      { hex: '#826652', name: 'Gray Orange' },
    ],
  },
  {
    role: 'Principal Sponsors',
    type: 'femme',
    note: 'Dress in soft neutrals',
    colors: [
      { hex: '#f3e0c7', name: 'Light Orange' },
      { hex: '#d8c1a5', name: 'Pastel Gray Orange' },
      { hex: '#b8a28e', name: 'Gray Orange' },
    ],
  },
  {
    role: 'Secondary Sponsors',
    type: 'femme',
    note: 'Dress in dark olive',
    colors: [{ hex: '#808000', name: 'Dark Olive' }],
  },
  {
    role: 'Guests',
    type: 'femme',
    note: 'Dress in any of these tones',
    colors: [
      { hex: '#cdc1ba', name: 'Pastel Gray Orange' },
      { hex: '#8f8177', name: 'Gray Orange' },
      { hex: '#d1aba6', name: 'Pastel Gray Red' },
      { hex: '#6f3b3e', name: 'Gray Red' },
      { hex: '#a7a376', name: 'Gray Yellow' },
      { hex: '#414224', name: 'Dark Gray Olive' },
      { hex: '#c2a35a', name: 'Gray Yellow' },
      { hex: '#844f39', name: 'Brown' },
    ],
  },
];

export const entourage = {
  parents: {
    groom: {
      label: 'Parents of the Groom',
      mother: 'Rochelle Villanueva Solis',
      father: 'Carlo Marcos Santos Solis',
    },
    bride: {
      label: 'Parents of the Bride',
      mother: 'Analiza Tibayan Lorio',
      father: 'Johanes Bisain Lorio',
    },
  },
  principalParticipants: [
    { role: 'Maid of Honor', name: 'Maryel Villegas' },
    { role: 'Best Man', name: 'Clyde Richmond Solis' },
  ],
  principalSponsors: [
    ['Rosa Ma. Corazon Aguilar', 'Jose Felix Babaran'],
    ['Eloisa Macabidang', 'Engr. Octavio Roman Macabidang'],
    ['Mary Anne Solis', 'Cecil Ponciano Solis'],
    ['Yolanda De Guzman', 'Nikkho De Guzman'],
    ['Vangie Rolle', 'Emrico Lorio'],
    ['Angelita Lopez', 'Mary Ann Villegas'],
  ],
  secondarySponsors: [
    { role: 'Veil', names: ['Cassiopeia Lorio', 'Wendell Millan'] },
    { role: 'Cord', names: ['Chelyka Ramei Solis', 'Jeremiah Medina'] },
    { role: 'Candle', names: ['Cheneil Rose Solis', 'Joseph Brian Salamanca'] },
  ],
  bridesmaids: [
    'Angelli Tan',
    'Kishan Garcia',
    'Alyssa Orosco',
    'Celine Tahimic',
    'Mitzi Ella Gener',
  ],
  groomsmen: [
    'Gill Wendell Quijano',
    'Benjamin Guzman',
    'Ilya Santos',
    'Rainer Solis',
    'Carl Cepeda',
    'Luis Carmelo Fernandez',
  ],
  bearers: [
    { role: 'Flower Girls', names: ['Shekainah Boaquin', 'Andrea Solis', 'Casey Solis'] },
    { role: 'Ring Bearer', names: ['Joshua Adrid'] },
    { role: 'Coin Bearer', names: ['Christian James Adrid'] },
    { role: 'Bible Bearer', names: ['Genre Zachary Lorio'] },
  ],
};

export const faqs = [
  {
    q: 'Do I need to RSVP?',
    a: `Yes. Please RSVP on or before ${'October 27, 2026'} so we can plan everything (food, seating, and all the little details) just right for you.`,
  },
  {
    q: 'Is there a parking space available for my car?',
    a: 'Yes. There is parking available for everyone at the venue. However, please take note that it is on a first come, first served basis.',
  },
  {
    q: 'I said "No" to the RSVP but I had a change of plans and can attend now. What should I do?',
    a: "We completely understand that plans can change! Please reach out to us as soon as possible and we'll do our best to accommodate you, depending on venue and catering arrangements.",
  },
  {
    q: "What if I RSVP'd but cannot attend?",
    a: "We'll definitely miss you, but we understand plans can change. Kindly send us a message at the soonest possible time if you're no longer able to make it so we can reallocate your seat/s.",
  },
  {
    q: 'Can I bring a plus one to the event?',
    a: 'We would love to celebrate with everyone, but due to limited capacity, we kindly ask that only invited guests attend. We truly appreciate your understanding.',
  },
  {
    q: 'Am I allowed to take pictures and/or videos during the ceremony?',
    a: 'Yes! Feel free to take photos and videos during the ceremony. Just be mindful to avoid blocking the view of others.',
  },
  {
    q: 'Am I allowed to bring kids to the wedding?',
    a: "As much as we love your little ones, we've decided to make our wedding an adults-only celebration. We hope you'll still be able to join us and enjoy the day with us!",
  },
  {
    q: 'Do you have a gift preference?',
    a: 'Your presence at our wedding is the greatest gift we could ask for. However, if you wish to give a gift, a monetary contribution would be deeply appreciated as we begin this new chapter together.',
  },
];

export const gallery = [
  '/images/gallery-1.jpg',
  '/images/gallery-2.jpg',
  '/images/gallery-3.jpg',
  '/images/gallery-4.jpg',
  '/images/gallery-5.jpg',
  '/images/gallery-6.jpg',
];

export const banks = [
  {
    label: 'GCash',
    accountName: 'Cyrielle T. Lorio',
    accountNumber: '0917 •••• •••',
    qr: '/images/qr-bank1.png',
  },
  {
    label: 'BPI',
    accountName: 'Carl R. Solis',
    accountNumber: '•••• •••• 1126',
    qr: '/images/qr-bank2.png',
  },
];

// Navbar anchors (id must match each section's id).
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'couple', label: 'Couple' },
  { id: 'story', label: 'Story' },
  { id: 'details', label: 'Details' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'dresscode', label: 'Dress Code' },
  { id: 'entourage', label: 'Entourage' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'gifts', label: 'Gifts' },
];
