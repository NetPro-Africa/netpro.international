/** The people behind NetPro International — advisory board and technical team. */

export type Member = {
  name: string;
  role?: string;
};

export type TeamGroup = {
  heading: string;
  members: Member[];
};

export const teamGroups: TeamGroup[] = [
  {
    heading: 'Advisory Board',
    members: [
      { name: 'Chukwuemeka Okereke', role: 'Founder & CEO' },
      { name: 'Dr. Victor Ezike' },
      { name: 'Prof. David Kuhns' },
      { name: 'Charles Odunukwe', role: 'Lead Nurse & ED, Product Promotion' },
      { name: 'Onyinyechi Okereke', role: 'Mental Health Nurse' },
      { name: 'Ogochukwu Odunukwe' },
    ],
  },
  {
    heading: 'Technical Team',
    members: [
      {
        name: 'Charles Odunukwe',
        role: 'Vice President, International',
      },
      {
        name: 'Dr Isaiah Gitonga',
        role: 'Vice President, East Africa',
      },
      {
        name: 'Temidayo Longe',
        role: 'DevOps Engineer',
      },
      {
        name: 'Prakash Mishra',
        role: 'Senior Solution Architect',
      },
      {
        name: 'Terence Onyeweke',
        role: 'Technical Lead',
      },
      {
        name: 'Chukwudi Aniegboka',
        role: 'Senior Software Developer',
      },
      {
        name: 'Diego Freeman',
        role: 'Senior Software Developer',
      },
      {
        name: 'Helena Eneh',
        role: 'Front-end Developer',
      },
      {
        name: 'Levio Ibe',
        role: 'Quality Assurance Lead',
      },
      {
        name: 'Jeremiah Udoh',
        role: 'Business Development Lead',
      },
      {
        name: 'Chioma Okoro',
        role: 'Chartered Accountant',
      },
    ],
  },
];

export const teamMembers = [
  {
    name: 'Dr ChukwuEmeka Okereke',
    role: 'Founder & CEO',
    initials: 'EO',
    tone: 'linear-gradient(135deg, #fbbf24, #6366f1)',
  },
  {
    name: 'Charles Odunukwe',
    role: 'Vice President, International',
    initials: 'CH',
    tone: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
  },
  {
    name: 'Dr Isaiah Gitonga',
    role: 'Vice President, East Africa',
    initials: 'IG',
    tone: 'linear-gradient(135deg, #10b981, #0891b2)',
  },
  {
    name: 'Temidayo Longe',
    role: 'DevOps Engineer',
    initials: 'TL',
    tone: 'linear-gradient(135deg, #f59e0b, #ef4444)',
  },
  {
    name: 'Prakash Mishra',
    role: 'Senior Solution Architect',
    initials: 'PM',
    tone: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  },
  {
    name: 'Terence Onyeweke',
    role: 'Technical Lead',
    initials: 'TO',
    tone: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
  },
  {
    name: 'Chukwudi Aniegboka',
    role: 'Senior Software Developer',
    initials: 'CA',
    tone: 'linear-gradient(135deg, #06b6d4, #2563eb)',
  },
  {
    name: 'Diego Freeman',
    role: 'Senior Software Developer',
    initials: 'DF',
    tone: 'linear-gradient(135deg, #f43f5e, #f97316)',
  },
  {
    name: 'Helena Eneh',
    role: 'Front-end Developer',
    initials: 'HE',
    tone: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
  },
  {
    name: 'Levio Ibe',
    role: 'Quality Assurance Lead',
    initials: 'LI',
    tone: 'linear-gradient(135deg, #22c55e, #14b8a6)',
  },
  {
    name: 'Jeremiah Udoh',
    role: 'Business Development Lead',
    initials: 'JU',
    tone: 'linear-gradient(135deg, #0ea5e9, #4338ca)',
  },
  {
    name: 'Chioma Okoro',
    role: 'Chartered Accountant',
    initials: 'CO',
    tone: 'linear-gradient(135deg, #fb923c, #fbbf24)',
  },
];
