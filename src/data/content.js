/**
 * Centralised site content.
 * Edit copy, links, speakers, talks and testimonials here —
 * components only handle presentation.
 */
import { images } from '../assets/images';

export const site = {
  name: 'Horizon Consulting & Training',
  logoText: 'Horizon',
  logoSuffix: 'CT',
  descriptor: 'Horizon Consulting & Training',
  email: 'hello@horizonct.com',
  phones: [
    { display: '98933 06153', tel: '+919893306153' },
    { display: '98673 29055', tel: '+919867329055' },
    { display: '98262 80256', tel: '+919826280256' },
  ],
  address: 'Sector A, 205, Shahpura, Bhopal (M.P.)',
  // Paste a YouTube/Vimeo embed URL here to enable the intro video.
  introVideoUrl: '',
};

/* Placeholder destinations — replace once real URLs exist. */
export const links = {
  book: `mailto:${site.email}?subject=${encodeURIComponent('Speaking engagement enquiry')}`,
  contact: `mailto:${site.email}?subject=${encodeURIComponent('Hello Horizon · CT')}`,
};

export const navigation = [
  { label: 'Home', href: '/', sectionId: 'home' },
  { label: 'About', href: '/about', page: '/about' },
  { label: 'Our Speakers', href: '/speakers', page: '/speakers' },
  { label: 'Topics', href: '/topics', page: '/topics' },
  { label: 'Contact', href: '/contact', page: '/contact' },
];

export const hero = {
  eyebrow: ['Motivational Speakers', 'A Team of Four'],
  headingLines: ['Real People.', 'Deeper Conversations.', 'Lasting Change.'],
  text: 'Four voices. One purpose — to help you find clarity, embrace change, and create a more intentional life.',
  primaryCta: { label: 'Book a Speaking Engagement', href: '#contact' },
  secondaryCta: { label: 'Watch Our Intro' },
  image: images.hero,
};

export const about = {
  label: 'About Us',
  headingLines: ['Four perspectives.', 'One shared belief.'],
  text: "We're a collective of four passionate speakers, each with a unique journey, background and perspective. Together, we bring honest conversations, practical tools and heartfelt stories to inspire individuals and teams to grow, adapt and thrive — in life and at work.",
  link: { label: 'Meet Our Team', href: '#team' },
  handwritten: ['Different', 'journeys.', 'Same purpose.'],
  image: images.aboutVase,
};

export const philosophy = {
  label: 'Our Speaking Philosophy',
  headingLines: ['Growth looks', 'different for everyone.'],
  items: [
    { icon: 'leaf', title: 'Be Authentic', text: ['Real change begins', 'with self-awareness.'] },
    { icon: 'mountain', title: 'Embrace the Process', text: ["Progress isn't linear,", "and that's okay."] },
    { icon: 'sun', title: 'Find Your Why', text: ['Purpose gives', 'life direction.'] },
    { icon: 'impact', title: 'Create Lasting Impact', text: ['Better individuals.', 'Stronger communities.'] },
  ],
};

export const talks = {
  label: 'Signature Talks & Workshops',
  headingLines: ['Thoughtful talks', 'for real life.'],
  text: 'From mental wellness and resilience to leadership and purpose, our talks are designed to spark reflection, build confidence and create actionable change — for individuals, teams and organisations.',
  link: { label: 'Explore All Programmes', href: '/topics' },
  items: [
    {
      id: 'balance',
      titleLines: ['Finding Balance', 'in a Busy World'],
      text: 'Mindfulness, focus and sustainable productivity.',
      image: images.talkBalance,
      alt: 'Misty mountain ridges at sunset',
      format: 'Keynote · Half-day Workshop',
      duration: '45–90 mins · Customisable',
      summary:
        'A grounded, practical exploration of attention, energy and healthy boundaries. Participants learn to step out of reactive busyness and build sustainable daily rhythms without sacrificing performance.',
      takeaways: [
        'Recognise early cognitive fatigue and reset focus in real time.',
        'Replace constant urgency with calm, intentional prioritisation.',
        'Build simple team habits that protect deep work and wellbeing.',
      ],
    },
    {
      id: 'resilience',
      titleLines: ['Resilience', 'in Uncertainty'],
      text: 'Turning challenges into growth opportunities.',
      image: images.talkResilience,
      alt: 'A small green seedling growing from stone',
      format: 'Keynote · Interactive Session',
      duration: '60 mins · Customisable',
      summary:
        'Change rarely arrives on our schedule. Through honest stories and evidence-informed reflection, this session equips people to stay steady through transition and adapt with clarity.',
      takeaways: [
        'Reframe disruption and setbacks without toxic positivity.',
        'Separate what is within your influence from what is noise.',
        'Cultivate emotional steadiness when decisions carry ambiguity.',
      ],
    },
    {
      id: 'leadership',
      titleLines: ['Leadership', 'with Empathy'],
      text: 'Building stronger teams and healthier cultures.',
      image: images.talkLeadership,
      alt: 'A winding river through a mountain valley',
      format: 'Leadership Workshop · Fireside',
      duration: '90 mins – Half Day',
      summary:
        'Trust is built in everyday conversations, not annual offsites. We unpack how compassionate candour, active listening and psychological safety unlock lasting accountability.',
      takeaways: [
        'Hold high standards alongside genuine human care.',
        'Listen for what goes unsaid during high-stakes team moments.',
        'Turn difficult feedback into constructive, trust-building dialogue.',
      ],
    },
    {
      id: 'chapter',
      titleLines: ['Your Next Chapter'],
      text: "Reimagine your goals, values and what's possible.",
      image: images.talkChapter,
      alt: 'A calm sunlit plaster interior',
      format: 'Keynote · Retreat Session',
      duration: '60–90 mins · Customisable',
      summary:
        'An invitation to pause and take honest stock of where you are headed. Ideal for leadership retreats, milestones and teams seeking renewed purpose and alignment.',
      takeaways: [
        'Clarify personal values that anchor everyday choices at work.',
        'Let go of outdated expectations and inherited definitions of success.',
        'Translate quiet reflection into concrete next steps.',
      ],
    },
  ],
};

export const booking = {
  label: 'Book Our Team',
  heading: 'Start a conversation.',
  subtitle:
    'Share a few details about your event or team and we will follow up within one business day with availability and tailored session ideas.',
  eventTypes: [
    'Keynote Talk',
    'Half-Day Workshop',
    'Leadership Offsite',
    'Panel / Fireside Chat',
    'Custom Programme',
  ],
};

export const team = {
  label: 'Meet the Team',
  headingLines: ['Four unique journeys.', 'One shared mission.'],
  link: { label: 'Explore Full Profiles', href: '/speakers' },
  members: [
    // focus = object-position, zoom/origin fine-tune the crop inside the torn frame.
    {
      id: 'ajeev',
      name: 'Ajeev Samuel',
      role: 'Co-Founder & Principal Consultant — Leadership & Career Development',
      tags: ['Leadership', 'Teams', 'Impact'],
      highlights: ['Soft Skills', 'Leadership Training', 'Communication Skills', 'Career Readiness'],
      image: images.teamAjeev,
      seed: 54,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
    {
      id: 'shridhar',
      name: 'Shridhar Patwardhan',
      role: 'Co-Founder & Senior Advisor — Strategy & Leadership',
      tags: ['Mindset', 'Purpose', 'Leadership'],
      highlights: ['Pharma Leadership', 'Sales Excellence', 'Market Strategy', 'Team Mentoring'],
      image: images.teamShridhar,
      seed: 11,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
    {
      id: 'vineet',
      name: 'Vineet Agrawal',
      role: 'Co-Founder & Director — Learning & Digital Transformation',
      tags: ['Resilience', 'Change', 'Growth'],
      highlights: ['Happiness Coach', 'AI Productivity', 'Cyber Security', 'Digital Skills'],
      image: images.teamVineet,
      seed: 37,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
    {
      id: 'monisha',
      name: 'Monisha Goyal',
      role: 'Communication & Soft Skills Trainer',
      tags: ['Wellness', 'Balance', 'Authenticity'],
      highlights: ['POSH Trainer', 'Spoken English', 'Workplace Communication', 'Confidence Building'],
      image: images.teamMonisha,
      seed: 23,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
  ],
};

export const testimonials = {
  label: 'Testimonials',
  heading: 'Real stories. Lasting impact.',
  // Swap `photo` and `logo` with real organisation/university photography and logo files when ready.
  items: [
    {
      id: 'meridian',
      photo: images.talkLeadership,
      photoAlt: 'Leadership session backdrop with Meridian Pharma',
      photoFocus: '50% 45%',
      quote: [
        'Their session was exactly what our team needed — honest, practical and deeply inspiring. Together, they created ',
        { strong: 'an unforgettable experience.' },
      ],
      orgName: 'Meridian Pharma',
      orgRole: 'HR Director · Leadership Offsite',
      monogram: 'MP',
      logo: '',
    },
    {
      id: 'deccan-uni',
      photo: images.talkChapter,
      photoAlt: 'Annual student and leadership conclave at Deccan Business University',
      photoFocus: '50% 50%',
      quote: [
        'Few speakers hold an auditorium of students and faculty with such calm authority. Our cohort left with ',
        { strong: 'clarity, confidence and purpose.' },
      ],
      orgName: 'Deccan Business University',
      orgRole: 'Student Affairs · Annual Conclave',
      monogram: 'DB',
      logo: '',
    },
    {
      id: 'veritas',
      photo: images.talkBalance,
      photoAlt: 'Executive workshop setting for Veritas Financial',
      photoFocus: '50% 50%',
      quote: [
        'Four different voices woven into one deeply coherent message. Our leaders walked out with practical tools and ',
        { strong: 'a renewed sense of purpose.' },
      ],
      orgName: 'Veritas Financial',
      orgRole: 'Head of People · Executive Session',
      monogram: 'VF',
      logo: '',
    },
    {
      id: 'sahyadri',
      photo: images.aboutVase,
      photoAlt: 'Faculty retreat hosted with Sahyadri Education Trust',
      photoFocus: '50% 60%',
      quote: [
        'Warm, grounded and genuinely moving from the very first minute. The conversations sparked by their workshop ',
        { strong: 'still shape how we work today.' },
      ],
      orgName: 'Sahyadri Education Trust',
      orgRole: 'Programme Lead · Faculty Retreat',
      monogram: 'SE',
      logo: '',
    },
    {
      id: 'nalanda-tech',
      photo: images.talkResilience,
      photoAlt: 'Career readiness keynote for Nalanda Tech Institute',
      photoFocus: '50% 50%',
      quote: [
        'They bridged campus theory and workplace presence so effortlessly, leaving our graduating cohort ',
        { strong: 'confident, articulate and career-ready.' },
      ],
      orgName: 'Nalanda Tech Institute',
      orgRole: 'Career Cell · Readiness Keynote',
      monogram: 'NT',
      logo: '',
    },
    {
      id: 'kestrel',
      photo: images.hero,
      photoAlt: 'Culture summit with Kestrel Digital Systems',
      photoFocus: '70% 55%',
      quote: [
        'Rarely have we seen an entire leadership room stay so genuinely engaged. Honest stories, real tools and ',
        { strong: 'a lasting shift in our culture.' },
      ],
      orgName: 'Kestrel Digital Systems',
      orgRole: 'Managing Director · Culture Summit',
      monogram: 'KD',
      logo: '',
    },
  ],
};

export const finalCta = {
  label: 'Bring Our Team to Your Organisation',
  heading: "Let's create meaningful change — together.",
  text: 'Book a speaking engagement for your next event, workshop or leadership program.',
  cta: { label: 'Get in Touch', href: links.contact },
  image: images.ctaStonesBotanical,
};

export const aboutPage = {
  hero: {
    eyebrow: 'About Horizon · CT',
    headingLines: [
      { text: 'Four Voices on Stage.' },
      { emphasis: 'One Purpose', suffix: ' in Every Room.' },
    ],
    text: 'Real conversations, lived experience, and practical shifts — delivered live on stages and in boardrooms to help people think deeper, lead better, and build lasting momentum.',
    primaryCta: { label: 'Book Our Speakers' },
    secondaryCta: { label: 'Watch Stage Reel' },
    // Paste a local .mp4/.webm import or hosted URL here to enable the looping stage video.
    videoUrl: '',
    // Paste a YouTube/Vimeo embed URL here to enable the full-sound stage showreel modal.
    stageReelUrl: '',
    posterImage: images.hero,
    scrollLabel: 'Scroll to explore',
  },
  trustedBy: {
    label: 'Trusted By',
    // Placeholder client organisations — add `logo: '/logos/...'` or imported image paths when ready.
    companies: [
      { id: 'meridian', name: 'Meridian Pharma', variant: 'serif', logo: '' },
      { id: 'veritas', name: 'Veritas FinTech', variant: 'caps', emblem: 'grid', logo: '' },
      { id: 'ashoka', name: 'Ashoka Learning', variant: 'classic', emblem: 'diamond', logo: '' },
      { id: 'kestrel', name: 'Kestrel BioLabs', variant: 'bold', logo: '' },
      { id: 'northbridge', name: 'Northbridge Capital', variant: 'editorial', logo: '' },
      { id: 'solstice', name: 'Solstice Cloud', variant: 'wide', logo: '' },
      { id: 'banyan', name: 'Banyan Health', variant: 'italic', logo: '' },
      { id: 'zenith', name: 'Zenith Systems', variant: 'mono-mark', logo: '' },
    ],
  },
  origins: {
    label: 'Origins & Mission',
    headingLines: ['Born from a', 'shared conviction.'],
    handwritten: ['Four paths.', 'One table.', 'Real change.'],
    stats: [
      { value: '04', label: 'Practitioners & Co-Founders' },
      { value: '04', label: 'Core Disciplines — Strategy, Leadership, Digital & Communication' },
      { value: '01', label: 'Shared Commitment — Honest, Practical Growth' },
    ],
    originTitle: 'How Horizon Began',
    originParagraphs: [
      'Horizon Consulting & Training began around a quiet conversation among four practitioners who noticed the same pattern across corporate stages and training rooms: inspirational talks often lifted the energy for an afternoon, only to fade by Monday morning.',
      'Drawing from decades across pharmaceutical leadership and sales strategy, career and leadership development, digital transformation and AI productivity, and workplace communication, Ajeev, Shridhar, Vineet, and Monisha came together to build something more enduring — a collective grounded in lived experience, honest dialogue, and tools teams can actually use.',
    ],
    missionTitle: 'Our Mission',
    missionPillars: [
      {
        num: '01',
        title: 'Depth over hype',
        text: 'We trade rehearsed motivational slogans for candid, grounded conversations that honour real complexity.',
      },
      {
        num: '02',
        title: 'Human-first practicality',
        text: 'Every keynote and workshop pairs reflection with clear habits people can apply the very next day.',
      },
      {
        num: '03',
        title: 'Change that endures',
        text: 'When individuals grow in clarity, empathy, and resilience, the teams and cultures around them shift too.',
      },
    ],
  },
  missionQuote: {
    label: 'Our Guiding Belief',
    quoteBefore:
      "We don't step onto a stage to be remembered for an hour — we show up to spark the honest conversations that ",
    quoteEmphasis: 'quietly reshape how people lead, work, and live',
    quoteAfter: ' long after the room empties.',
    attribution: 'The Horizon Collective · Ajeev, Shridhar, Vineet & Monisha',
  },
  faq: {
    label: 'Common Questions',
    headingLines: ['Answers before', 'we begin.'],
    text: 'Everything event organisers, HR leaders, and institutions typically ask when planning a keynote, workshop, or custom programme with us.',
    ctaLabel: 'Still have a question? Start a conversation',
    items: [
      {
        question: 'Can we book an individual speaker or the full collective of four?',
        answer:
          'Both options are available. Depending on your event agenda, you can invite a single speaker for a focused keynote or workshop, pair two perspectives for a fireside conversation, or bring all four speakers together for a full-day leadership summit or multi-track programme.',
      },
      {
        question: 'Do you tailor talks and workshops to our organisation?',
        answer:
          'Yes. Every engagement starts with a brief discovery call to understand your audience, current transitions, and goals. We adapt stories, reflection exercises, and practical frameworks directly to your industry and team context.',
      },
      {
        question: 'What session formats and durations do you offer?',
        answer:
          'We deliver 45–90 minute keynotes, interactive 90-minute sessions, half-day and full-day capability workshops, panel and fireside dialogues, and multi-session leadership offsites.',
      },
      {
        question: 'Are sessions available in person, virtually, or hybrid?',
        answer:
          'We work seamlessly across all three formats — in-person conferences and corporate offsites across India and internationally, live interactive virtual sessions for distributed teams, and hybrid townhalls.',
      },
      {
        question: 'Who are your sessions best suited for?',
        answer:
          'Our work spans senior leadership teams, mid-level managers, sales and commercial organisations, early-career cohorts, and academic institutions — wherever clarity, communication, resilience, and human leadership matter.',
      },
      {
        question: 'How far in advance should we reach out to reserve dates?',
        answer:
          'For multi-speaker summits or offsite programmes, 4–8 weeks of lead time helps us coordinate schedules and custom preparation cleanly, though we are always happy to check availability for shorter timelines.',
      },
    ],
  },
};

export const speakersPage = {
  hero: {
    label: 'Our Speakers',
    headingLines: [
      { text: 'Four Voices.' },
      { emphasis: 'Decades of', suffix: ' Lived Craft.' },
    ],
    text: 'Corporate leaders, educators, and communication specialists — united by a shared commitment to practical, enduring growth for students, teams, and organisations.',
    handwritten: ['Four crafts.', 'One stage.', 'Built to last.'],
  },
  collective: {
    label: 'The Collective at a Glance',
    heading: 'Four distinct disciplines. One cohesive experience.',
    text: 'Four complementary backgrounds brought together under one roof — spanning corporate leadership, pharmaceutical sales, AI & digital literacy, and workplace communication.',
    stats: [
      { value: '90+', label: 'Combined Years in Training, Sales & Leadership' },
      { value: '700+', label: 'Students & Professionals Mentored' },
      { value: '04', label: 'Core Domains — Corporate, AI, Sales & Communication' },
    ],
  },
  speakers: [
    {
      id: 'ajeev',
      num: '01',
      name: 'Ajeev Samuel',
      firstName: 'Ajeev',
      shortLabel: '30+ Yrs · Books to Boardroom',
      role: 'Corporate Trainer · Leadership & Placement Readiness',
      tags: ['Leadership', 'Teams', 'Impact'],
      bio: "A results-driven Corporate Trainer with 30+ years of experience in Training & Development and Sales & Marketing. Ajeev empowers students and professionals with industry-relevant skills through his signature 'Books to Boardroom' program. Having trained 200+ students and led teams at Franco Indian Pharmaceuticals as Deputy General Manager, he excels in communication, leadership, and placement readiness.",
      credentials: [
        { value: '30+ Years', label: 'Training & Development, Sales & Marketing' },
        { value: '200+ Students', label: "Trained via 'Books to Boardroom' Program" },
        { value: 'Former DGM', label: 'Franco Indian Pharmaceuticals' },
      ],
      specialties: [
        'Books to Boardroom',
        'Communication',
        'Leadership',
        'Placement Readiness',
        'Sales & Marketing',
      ],
      image: images.teamAjeev,
      seed: 54,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
    {
      id: 'shridhar',
      num: '02',
      name: 'Shridhar Patwardhan',
      firstName: 'Shridhar',
      shortLabel: '35 Yrs · Sales & Career Coaching',
      role: 'Pharmaceutical Sales Veteran · Motivator & Career Educator',
      tags: ['Mindset', 'Purpose', 'Leadership'],
      bio: 'A seasoned pharmaceutical sales professional with 35 years of expertise, including roles as Zonal Sales Manager and District Sales Manager in multinational companies. Now a freelance motivator and educator, Shridhar specializes in coaching aspiring professionals on sales strategies, communication skills, and professional networking while delivering impactful seminars on career development.',
      credentials: [
        { value: '35 Years', label: 'Multinational Pharmaceutical Sales Expertise' },
        { value: 'Senior Roles', label: 'Zonal Sales Manager & District Sales Manager' },
        { value: 'Educator', label: 'Freelance Motivator & Career Coach' },
      ],
      specialties: [
        'Sales Strategies',
        'Communication Skills',
        'Professional Networking',
        'Career Development',
        'Executive Mentoring',
      ],
      image: images.teamShridhar,
      seed: 11,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
    {
      id: 'vineet',
      num: '03',
      name: 'Vineet Agrawal',
      firstName: 'Vineet',
      shortLabel: '25 Yrs · AI Tools & Happiness',
      role: 'Business Domains, AI Tools & Qualified Happiness Trainer',
      tags: ['Resilience', 'Change', 'Growth'],
      bio: 'A dynamic trainer with 25 years of experience in teaching business domains. Vineet specializes in AI Tools, ChatGPT training, and leadership workshops for Income Tax Departments, SBI, LIC, and corporate groups. As a Qualified Happiness Trainer and former President of Junior Chamber International, he brings innovative approaches to entrepreneurship development and digital literacy.',
      credentials: [
        { value: '25 Years', label: 'Teaching Business Domains & Leadership' },
        { value: 'Key Clients', label: 'Income Tax Departments, SBI, LIC & Corporates' },
        { value: 'Former President', label: 'Junior Chamber International · Happiness Trainer' },
      ],
      specialties: [
        'AI Tools & ChatGPT',
        'Leadership Workshops',
        'Happiness Training',
        'Entrepreneurship',
        'Digital Literacy',
      ],
      image: images.teamVineet,
      seed: 37,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
    {
      id: 'monisha',
      num: '04',
      name: 'Monisha Goyal',
      firstName: 'Monisha',
      shortLabel: '500+ Trained · English & POSH',
      role: 'Communication Skills Expert & POSH Trainer',
      tags: ['Wellness', 'Balance', 'Authenticity'],
      bio: 'A dedicated communication skills expert who has trained over 500 students in English communication. Monisha excels in conducting POSH (Prevention of Sexual Harassment) training sessions and specializes in building confident communicators through practical, result-oriented methodologies.',
      credentials: [
        { value: '500+ Students', label: 'Trained in English Communication' },
        { value: 'POSH Trainer', label: 'Prevention of Sexual Harassment Sessions' },
        { value: 'Approach', label: 'Practical, Result-Oriented Methodologies' },
      ],
      specialties: [
        'English Communication',
        'POSH Training',
        'Confidence Building',
        'Workplace Etiquette',
        'Practical Methodologies',
      ],
      image: images.teamMonisha,
      seed: 23,
      focus: '50% 50%',
      zoom: 1,
      origin: '50% 50%',
    },
  ],
};

export const topicsPage = {
  hero: {
    label: 'Topics & Programmes',
    headingLines: [
      { text: 'Tailored Programmes.' },
      { emphasis: 'Built for', suffix: ' Real Rooms.' },
    ],
    text: 'Practical, high-impact training designed around the realities of your audience — from government training academies and corporate teams to graduating university cohorts.',
    handwritten: ['Every room.', 'Every stage.', 'Real growth.'],
  },
  tracks: [
    {
      id: 'government',
      num: '01',
      navTitle: 'Government & Public Sector',
      navMeta: 'Academies · Officer Induction · PSUs',
      label: 'Government & Public Sector',
      title: 'Equipping public officers for modern governance.',
      summary:
        'Structured induction and capability programmes tailored for national training academies, government departments, and public sector institutions — blending protocol, clarity, digital readiness, and officer wellbeing.',
      audienceChips: [
        'Training Academies (NACIN · NADT)',
        'Income Tax & Revenue Dept.',
        'Public Sector Banks (SBI · LIC)',
        'Officer Induction Batches',
      ],
      image: images.talkLeadership,
      imageAlt: 'Winding river through a calm mountain valley',
      bookingTopic: 'Government & Public Sector Programme',
      ctaLabel: 'Enquire for Government Programmes',
      modules: [
        {
          format: 'Induction · Protocol',
          title: 'Executive Etiquette & Officer Presence',
          text: 'Formal dressing, dining etiquette, general office protocol, and composed institutional representation for newly inducted and serving officers.',
          outcomes: [
            'Professional conduct & ceremonial protocol',
            'Confident formal communication & bearing',
          ],
        },
        {
          format: 'Digital · Hands-On',
          title: 'AI Tools & Digital Literacy for Governance',
          text: 'Practical, responsible use of modern AI tools and ChatGPT workflows to streamline drafting, research, and everyday departmental productivity.',
          outcomes: [
            'Applied AI prompting for office tasks',
            'Faster, clearer documentation & analysis',
          ],
        },
        {
          format: 'Wellbeing · Leadership',
          title: 'Leadership, Resilience & Happiness at Work',
          text: 'Grounded workshops led by a Qualified Happiness Trainer to build emotional steadiness, team synergy, and sustainable performance under public pressure.',
          outcomes: [
            'Practical stress & energy management',
            'Collaborative leadership across ranks',
          ],
        },
        {
          format: 'Compliance · Culture',
          title: 'Workplace Communication & POSH Awareness',
          text: 'Clear inter-departmental communication paired with structured POSH (Prevention of Sexual Harassment) awareness for respectful, safe public offices.',
          outcomes: [
            'Constructive workplace dialogue',
            'Clear understanding of POSH guidelines',
          ],
        },
      ],
    },
    {
      id: 'corporate',
      num: '02',
      navTitle: 'Corporate Offices',
      navMeta: 'Leadership · Sales · AI · POSH',
      label: 'Corporate Offices & Enterprises',
      title: 'Practical capability for high-performing teams.',
      summary:
        'Lived corporate experience brought straight into your boardrooms and offsites — helping managers, sales teams, and cross-functional staff communicate clearly, sell ethically, adopt AI tools, and lead with empathy.',
      audienceChips: [
        'Leadership & Mid-Management',
        'Sales & Commercial Teams',
        'Pharmaceutical & Enterprise Groups',
        'HR & L&D Initiatives',
      ],
      image: images.talkBalance,
      imageAlt: 'Misty mountain ridges at warm sunset',
      bookingTopic: 'Corporate Offices & Leadership Programme',
      ctaLabel: 'Enquire for Corporate Programmes',
      modules: [
        {
          format: 'Commercial · Strategy',
          title: 'Sales Excellence & Relationship Strategy',
          text: 'Drawing on 35+ years of multinational pharmaceutical sales leadership — sharpening territory strategy, client trust, and persuasive field communication.',
          outcomes: [
            'Consultative sales & negotiation habits',
            'Sustainable pipeline & team mentoring',
          ],
        },
        {
          format: 'Management · Culture',
          title: 'Leadership with Empathy & Team Alignment',
          text: 'Moving beyond theory to build psychologically safe, accountable teams through honest feedback, active listening, and purposeful decision-making.',
          outcomes: [
            'High-trust managerial conversations',
            'Clear ownership without burnout',
          ],
        },
        {
          format: 'Productivity · AI',
          title: 'AI Tools & ChatGPT for Modern Teams',
          text: 'Hands-on corporate training to integrate AI assistants into daily business workflows, presentations, reporting, and problem-solving.',
          outcomes: [
            'Role-specific AI workflow templates',
            'Immediate time savings across business functions',
          ],
        },
        {
          format: 'Workplace · Compliance',
          title: 'Business Communication & POSH Training',
          text: 'Strengthening spoken English, executive confidence, and workplace etiquette alongside dedicated POSH compliance sessions for healthy office cultures.',
          outcomes: [
            'Articulate client & boardroom presence',
            'Compliant, respectful workplace standards',
          ],
        },
      ],
    },
    {
      id: 'university',
      num: '03',
      navTitle: 'University Students',
      navMeta: 'Books to Boardroom · Placements · Careers',
      label: 'Universities & Graduating Cohorts',
      title: 'Bridging classrooms and confident careers.',
      summary:
        'Designed for colleges, professional departments, and placement cells — anchored by our signature "Books to Boardroom" methodology to turn academic potential into workplace readiness.',
      audienceChips: [
        'Graduating & Final-Year Batches',
        'Pharmacy, Management & Tech Colleges',
        'Training & Placement Cells',
        'Campus Seminars & Bootcamps',
      ],
      image: images.talkChapter,
      imageAlt: 'Calm sunlit architectural plaster interior',
      bookingTopic: 'University & Campus Readiness Programme',
      ctaLabel: 'Enquire for Campus Programmes',
      modules: [
        {
          format: 'Signature Programme',
          title: 'Books to Boardroom — Placement Readiness',
          text: 'Our flagship transition workshop bridging campus theory and corporate expectations — covering interviews, group discussions, and first-year workplace habits.',
          outcomes: [
            'Interview & group discussion mastery',
            'Corporate etiquette & professional mindset',
          ],
        },
        {
          format: 'Fluency · Confidence',
          title: 'English Communication & Stage Presence',
          text: 'Result-oriented spoken English and communication training proven across 500+ students to replace hesitation with clarity and authentic confidence.',
          outcomes: [
            'Structured spoken & written clarity',
            'Overcoming stage & interview anxiety',
          ],
        },
        {
          format: 'Careers · Industry',
          title: 'Career Roadmaps & Professional Networking',
          text: 'Candid industry seminars — including pharmaceutical and corporate career pathways — equipping students with networking skills and long-term direction.',
          outcomes: [
            'Realistic industry opportunities & challenges',
            'Actionable networking & personal branding',
          ],
        },
        {
          format: 'Future Skills · Innovation',
          title: 'Entrepreneurship & Smart AI Literacy',
          text: 'Helping students cultivate entrepreneurial thinking alongside ethical, practical AI and digital literacy skills that stand out from day one.',
          outcomes: [
            'Idea validation & problem-solving mindset',
            'Effective AI tools for study & early careers',
          ],
        },
      ],
    },
  ],
  formats: {
    label: 'Delivery Formats',
    heading: 'Flexible structures built around your calendar.',
    items: [
      {
        num: '01',
        title: 'Keynotes & Guest Lectures',
        duration: '60 – 90 mins',
        text: 'Focused, high-energy sessions for conclaves, department lectures, and annual gatherings.',
      },
      {
        num: '02',
        title: 'Interactive Workshops',
        duration: 'Half Day · Full Day',
        text: 'Hands-on exercises, live role-plays, and practical frameworks teams apply immediately.',
      },
      {
        num: '03',
        title: 'Induction & Bootcamp Series',
        duration: 'Multi-Session',
        text: 'Structured multi-day modules for government officer inductions and campus placement readiness.',
      },
      {
        num: '04',
        title: 'In-Person, Virtual & Hybrid',
        duration: 'Pan-India & Online',
        text: 'Seamless facilitation at your campus, office, or academy — as well as live interactive online cohorts.',
      },
    ],
  },
  process: {
    label: 'How We Work',
    headingLines: ['Every programme starts', 'with listening.'],
    steps: [
      {
        num: '01',
        title: 'Context & Discovery',
        text: 'We align on your audience profile, institutional objectives, and the specific gaps you want the session to address.',
      },
      {
        num: '02',
        title: 'Tailored Curriculum',
        text: 'Stories, exercises, and practical tools are adapted directly to your department, industry, or student discipline.',
      },
      {
        num: '03',
        title: 'Grounded Delivery',
        text: 'Engaging, candid sessions designed to leave participants with clear habits they can practise the very next day.',
      },
    ],
  },
};

export const contactPage = {
  hero: {
    label: 'Contact Us',
    headingLines: [
      { text: 'Start a' },
      { emphasis: 'Conversation', suffix: ' With Us.' },
    ],
    text: 'Planning a government training programme, a corporate workshop, or a university seminar? Call us directly, visit our Bhopal office, or send an enquiry below — we respond within one business day.',
    handwritten: ['Honest talks.', 'Warm welcome.', 'Always here.'],
  },
  details: {
    phones: site.phones,
    address: site.address,
    addressNote:
      'Based in Bhopal, Madhya Pradesh — facilitating in-person sessions across India and live online.',
    email: site.email,
    hours: 'Monday – Saturday · 9:30 AM – 6:30 PM IST',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sector+A,+205,+Shahpura,+Bhopal,+Madhya+Pradesh',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Sector+A,+205,+Shahpura,+Bhopal,+Madhya+Pradesh&output=embed',
    nextSteps: [
      { num: '01', text: 'A prompt response from our team within one business day.' },
      { num: '02', text: 'A brief discovery call to understand your audience and goals.' },
      { num: '03', text: 'A tailored programme outline, format, and schedule proposal.' },
    ],
  },
  form: {
    label: 'Send an Enquiry',
    heading: 'Tell us about your upcoming programme.',
    subtitle:
      'Share a few details about your institution, audience, and preferred dates so we can respond with tailored programme suggestions.',
    audiences: [
      'Government & Public Sector',
      'Corporate Offices & Enterprises',
      'Universities & Colleges',
      'General Enquiry',
    ],
  },
  location: {
    label: 'Our Office',
    heading: 'Rooted in Bhopal. Working across India.',
    text: 'Whether you are hosting an academy induction, a corporate offsite, or a campus placement workshop, we partner with institutions across Madhya Pradesh, pan-India, and virtually.',
    mapCta: 'Open in Google Maps',
  },
};
