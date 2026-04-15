// Mock data for WorkMatch application

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'jobseeker' | 'employer' | 'admin';
  avatar?: string;
}

export interface JobSeeker extends User {
  role: 'jobseeker';
  skills: string[];
  location: {
    city: string;
    lat: number;
    lng: number;
  };
  experience: string;
  education: string;
  resume?: string;
  phone?: string;
  bio?: string;
}

export interface Employer extends User {
  role: 'employer';
  company: string;
  companyLogo?: string;
  location: {
    city: string;
    lat: number;
    lng: number;
  };
  industry: string;
  companySize?: string;
  website?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  description: string;
  requirements: string[];
  skills: string[];
  location: {
    city: string;
    address: string;
    lat: number;
    lng: number;
  };
  salary: {
    min: number;
    max: number;
    currency: string;
  };
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  postedBy: string;
  postedDate: string;
  applicants: number;
  status: 'active' | 'closed';
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  appliedDate: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'accepted';
  matchScore: number;
  skills: string[];
}

export interface Notification {
  id: string;
  userId: string;
  message: string;
  type: 'application' | 'match' | 'status' | 'system';
  read: boolean;
  timestamp: string;
}

// Skills database
export const availableSkills = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java',
  'C++', 'SQL', 'MongoDB', 'PostgreSQL', 'Git', 'Docker',
  'AWS', 'Azure', 'UI/UX Design', 'Figma', 'Photoshop',
  'Customer Service', 'Sales', 'Marketing', 'Content Writing',
  'Data Analysis', 'Excel', 'Project Management', 'Leadership',
  'Communication', 'Problem Solving', 'Accounting', 'Finance',
  'HR Management', 'Teaching', 'Healthcare', 'Nursing'
];

// Mock users
export const mockJobSeekers: JobSeeker[] = [
  {
    id: 'js1',
    email: 'john.doe@email.com',
    name: 'John Doe',
    role: 'jobseeker',
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript'],
    location: { city: 'Manila', lat: 14.5995, lng: 120.9842 },
    experience: 'Fresh Graduate',
    education: 'BS Computer Science',
    bio: 'Passionate about web development and eager to start my career.',
    phone: '+63 912 345 6789'
  },
  {
    id: 'js2',
    email: 'maria.santos@email.com',
    name: 'Maria Santos',
    role: 'jobseeker',
    skills: ['UI/UX Design', 'Figma', 'Photoshop', 'HTML', 'CSS'],
    location: { city: 'Quezon City', lat: 14.6760, lng: 121.0437 },
    experience: '1 year',
    education: 'BS Information Technology',
    bio: 'Creative designer with a passion for user-centered design.',
    phone: '+63 923 456 7890'
  },
  {
    id: 'js3',
    email: 'pedro.reyes@email.com',
    name: 'Pedro Reyes',
    role: 'jobseeker',
    skills: ['Customer Service', 'Sales', 'Communication', 'Excel'],
    location: { city: 'Makati', lat: 14.5547, lng: 121.0244 },
    experience: 'Fresh Graduate',
    education: 'BS Business Administration',
    bio: 'Enthusiastic professional ready to deliver excellent customer service.',
    phone: '+63 934 567 8901'
  }
];

export const mockEmployers: Employer[] = [
  {
    id: 'emp1',
    email: 'hr@techcorp.com',
    name: 'Tech Corp HR',
    role: 'employer',
    company: 'Tech Corp Philippines',
    location: { city: 'Makati', lat: 14.5547, lng: 121.0244 },
    industry: 'Technology',
    companySize: '50-200 employees',
    website: 'www.techcorp.ph'
  },
  {
    id: 'emp2',
    email: 'hiring@creativestudio.com',
    name: 'Creative Studio HR',
    role: 'employer',
    company: 'Creative Studio Inc.',
    location: { city: 'Quezon City', lat: 14.6760, lng: 121.0437 },
    industry: 'Design & Marketing',
    companySize: '10-50 employees',
    website: 'www.creativestudio.ph'
  },
  {
    id: 'emp3',
    email: 'jobs@retailplus.com',
    name: 'Retail Plus HR',
    role: 'employer',
    company: 'Retail Plus',
    location: { city: 'Manila', lat: 14.5995, lng: 120.9842 },
    industry: 'Retail',
    companySize: '200+ employees',
    website: 'www.retailplus.ph'
  }
];

// Mock jobs
export const mockJobs: Job[] = [
  {
    id: 'job1',
    title: 'Junior Frontend Developer',
    company: 'Tech Corp Philippines',
    description: 'We are looking for a passionate Junior Frontend Developer to join our growing team. You will work on exciting web applications using modern technologies.',
    requirements: [
      'Fresh graduate or 1 year experience',
      'Strong knowledge of JavaScript and React',
      'Understanding of responsive design',
      'Good communication skills'
    ],
    skills: ['JavaScript', 'React', 'TypeScript', 'Git'],
    location: {
      city: 'Makati',
      address: 'Ayala Avenue, Makati City',
      lat: 14.5547,
      lng: 121.0244
    },
    salary: { min: 25000, max: 35000, currency: 'PHP' },
    type: 'Full-time',
    postedBy: 'emp1',
    postedDate: '2026-04-10',
    applicants: 12,
    status: 'active'
  },
  {
    id: 'job2',
    title: 'UI/UX Designer',
    company: 'Creative Studio Inc.',
    description: 'Join our creative team as a UI/UX Designer. Work on diverse projects for local and international clients.',
    requirements: [
      'Portfolio showcasing design work',
      'Proficiency in Figma and Adobe Creative Suite',
      'Understanding of user-centered design principles',
      'Fresh graduates are welcome'
    ],
    skills: ['UI/UX Design', 'Figma', 'Photoshop', 'Communication'],
    location: {
      city: 'Quezon City',
      address: 'Quezon Avenue, Quezon City',
      lat: 14.6760,
      lng: 121.0437
    },
    salary: { min: 28000, max: 40000, currency: 'PHP' },
    type: 'Full-time',
    postedBy: 'emp2',
    postedDate: '2026-04-12',
    applicants: 8,
    status: 'active'
  },
  {
    id: 'job3',
    title: 'Customer Service Representative',
    company: 'Retail Plus',
    description: 'We need enthusiastic individuals to provide excellent customer service in our retail stores.',
    requirements: [
      'Good communication skills',
      'Customer-oriented mindset',
      'Willing to work on weekends',
      'Fresh graduates welcome'
    ],
    skills: ['Customer Service', 'Communication', 'Sales'],
    location: {
      city: 'Manila',
      address: 'Taft Avenue, Manila',
      lat: 14.5995,
      lng: 120.9842
    },
    salary: { min: 18000, max: 22000, currency: 'PHP' },
    type: 'Full-time',
    postedBy: 'emp3',
    postedDate: '2026-04-08',
    applicants: 25,
    status: 'active'
  },
  {
    id: 'job4',
    title: 'Backend Developer Intern',
    company: 'Tech Corp Philippines',
    description: 'Internship opportunity for students interested in backend development. Learn from experienced developers.',
    requirements: [
      'Currently enrolled in IT/CS program',
      'Basic knowledge of Node.js or Python',
      'Eager to learn',
      'Available for 3-6 months'
    ],
    skills: ['Node.js', 'JavaScript', 'SQL', 'Git'],
    location: {
      city: 'Makati',
      address: 'Ayala Avenue, Makati City',
      lat: 14.5547,
      lng: 121.0244
    },
    salary: { min: 8000, max: 12000, currency: 'PHP' },
    type: 'Internship',
    postedBy: 'emp1',
    postedDate: '2026-04-13',
    applicants: 15,
    status: 'active'
  },
  {
    id: 'job5',
    title: 'Graphic Designer',
    company: 'Creative Studio Inc.',
    description: 'Looking for a creative Graphic Designer to create visual content for various marketing materials.',
    requirements: [
      'Portfolio of design projects',
      'Proficiency in Adobe Photoshop and Illustrator',
      '1-2 years experience or fresh graduate with strong portfolio'
    ],
    skills: ['Photoshop', 'UI/UX Design', 'Marketing', 'Communication'],
    location: {
      city: 'Quezon City',
      address: 'Quezon Avenue, Quezon City',
      lat: 14.6760,
      lng: 121.0437
    },
    salary: { min: 22000, max: 30000, currency: 'PHP' },
    type: 'Full-time',
    postedBy: 'emp2',
    postedDate: '2026-04-11',
    applicants: 10,
    status: 'active'
  },
  {
    id: 'job6',
    title: 'Sales Associate',
    company: 'Retail Plus',
    description: 'Join our sales team and help customers find the perfect products while achieving sales targets.',
    requirements: [
      'Excellent interpersonal skills',
      'Sales-driven mindset',
      'Flexible schedule',
      'No experience required'
    ],
    skills: ['Sales', 'Customer Service', 'Communication'],
    location: {
      city: 'Pasig',
      address: 'Ortigas Center, Pasig City',
      lat: 14.5764,
      lng: 121.0851
    },
    salary: { min: 17000, max: 20000, currency: 'PHP' },
    type: 'Full-time',
    postedBy: 'emp3',
    postedDate: '2026-04-09',
    applicants: 18,
    status: 'active'
  },
  {
    id: 'job7',
    title: 'Full Stack Developer',
    company: 'Tech Corp Philippines',
    description: 'Experienced developer needed to work on full-stack web applications using modern technologies.',
    requirements: [
      '2+ years of experience',
      'Strong knowledge of React and Node.js',
      'Experience with databases (PostgreSQL/MongoDB)',
      'Team player with good communication'
    ],
    skills: ['JavaScript', 'React', 'Node.js', 'PostgreSQL', 'MongoDB', 'Git'],
    location: {
      city: 'Taguig',
      address: 'BGC, Taguig City',
      lat: 14.5176,
      lng: 121.0509
    },
    salary: { min: 50000, max: 80000, currency: 'PHP' },
    type: 'Full-time',
    postedBy: 'emp1',
    postedDate: '2026-04-14',
    applicants: 6,
    status: 'active'
  },
  {
    id: 'job8',
    title: 'Data Entry Clerk',
    company: 'Retail Plus',
    description: 'Part-time position for data entry and administrative support.',
    requirements: [
      'Fast and accurate typing skills',
      'Proficiency in MS Excel',
      'Attention to detail',
      'Available 4 hours per day'
    ],
    skills: ['Excel', 'Data Analysis', 'Communication'],
    location: {
      city: 'Manila',
      address: 'Taft Avenue, Manila',
      lat: 14.5995,
      lng: 120.9842
    },
    salary: { min: 12000, max: 15000, currency: 'PHP' },
    type: 'Part-time',
    postedBy: 'emp3',
    postedDate: '2026-04-07',
    applicants: 30,
    status: 'active'
  }
];

// Mock applications
export const mockApplications: Application[] = [
  {
    id: 'app1',
    jobId: 'job1',
    jobTitle: 'Junior Frontend Developer',
    company: 'Tech Corp Philippines',
    applicantId: 'js1',
    applicantName: 'John Doe',
    applicantEmail: 'john.doe@email.com',
    appliedDate: '2026-04-14',
    status: 'pending',
    matchScore: 95,
    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript']
  },
  {
    id: 'app2',
    jobId: 'job2',
    jobTitle: 'UI/UX Designer',
    company: 'Creative Studio Inc.',
    applicantId: 'js2',
    applicantName: 'Maria Santos',
    applicantEmail: 'maria.santos@email.com',
    appliedDate: '2026-04-13',
    status: 'shortlisted',
    matchScore: 92,
    skills: ['UI/UX Design', 'Figma', 'Photoshop', 'HTML', 'CSS']
  },
  {
    id: 'app3',
    jobId: 'job3',
    jobTitle: 'Customer Service Representative',
    company: 'Retail Plus',
    applicantId: 'js3',
    applicantName: 'Pedro Reyes',
    applicantEmail: 'pedro.reyes@email.com',
    appliedDate: '2026-04-12',
    status: 'reviewed',
    matchScore: 85,
    skills: ['Customer Service', 'Sales', 'Communication', 'Excel']
  }
];

// Mock notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif1',
    userId: 'js1',
    message: 'Your application for Junior Frontend Developer has been received',
    type: 'application',
    read: false,
    timestamp: '2026-04-14T10:30:00'
  },
  {
    id: 'notif2',
    userId: 'js2',
    message: 'You have been shortlisted for UI/UX Designer position!',
    type: 'status',
    read: false,
    timestamp: '2026-04-13T15:45:00'
  },
  {
    id: 'notif3',
    userId: 'emp1',
    message: 'You received a new application from John Doe',
    type: 'application',
    read: true,
    timestamp: '2026-04-14T10:30:00'
  },
  {
    id: 'notif4',
    userId: 'js1',
    message: '3 new job matches found near your location!',
    type: 'match',
    read: false,
    timestamp: '2026-04-15T08:00:00'
  }
];

// Utility function to calculate distance between two coordinates (Haversine formula)
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

// Utility function to calculate skill match percentage
export function calculateSkillMatch(userSkills: string[], jobSkills: string[]): number {
  if (jobSkills.length === 0) return 0;
  const matches = jobSkills.filter(skill => 
    userSkills.some(userSkill => 
      userSkill.toLowerCase() === skill.toLowerCase()
    )
  ).length;
  return Math.round((matches / jobSkills.length) * 100);
}
