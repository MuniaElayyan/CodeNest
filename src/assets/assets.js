import logo from './logo.svg'
import logo_dark from './logo_dark.svg'
import arrow_icon from './arrow_icon.svg'
import menu_icon from './menu_icon.svg'
import menu_icon_dark from './menu_icon_dark.svg'
import close_icon from './close_icon.svg'
import email_icon from './email_icon.svg'
import person_icon from './person_icon.svg'
import facebook_icon from './facebook_icon.svg'
import twitter_icon from './twitter_icon.svg'
import instagram_icon from './instagram_icon.svg'
import linkedin_icon from './linkedin_icon.svg'
import sun_icon from './sun_icon.svg'
import moon_icon from './moon_icon.svg'
import phone_icon from './phone_icon.svg'

import hero_team from './hero_team.jpg'

import project_ufuq_ecommerce from './projects/project-ufuq-ecommerce.jpg'
import project_ufuq_analytics from './projects/project-ufuq-analytics.jpg'
import project_nabd_fitness from './projects/project-nabd-fitness.jpg'
import project_balaghati_publishing from './projects/project-balaghati-publishing.jpg'
import project_tawasol_social from './projects/project-tawasol-social.jpg'

import team_nabil_haddad from './team/nabil-haddad.png'
import team_rana_khalil from './team/rana-khalil.png'
import team_lina_abu_zaid from './team/lina-abu-zaid.png'
import team_omar_nasser from './team/omar-nasser.png'
import team_dana_sabri from './team/dana-sabri.png'
import team_maha_darwish from './team/maha-darwish.png'
import team_yousef_salameh from './team/yousef-salameh.png'
import team_salma_odeh from './team/salma-odeh.png'

import grad_yara_ahmad from './graduates/yara-ahmad.jpg'
import grad_kareem_hasan from './graduates/kareem-hasan.jpg'
import grad_lama_omar from './graduates/lama-omar.jpg'
import grad_zaid_samir from './graduates/zaid-samir.jpg'
import grad_nour_hani from './graduates/nour-hani.jpg'
import grad_adam_sami from './graduates/adam-sami.jpg'

import review_ahmad_khalil from './reviews/ahmad-khalil.jpg'
import review_sara_nasser from './reviews/sara-nasser.jpg'
import review_omar_saleh from './reviews/omar-saleh.jpg'

const assets = {
  logo,
  logo_dark,
  arrow_icon,
  menu_icon,
  menu_icon_dark,
  close_icon,
  email_icon,
  person_icon,
  facebook_icon,
  twitter_icon,
  instagram_icon,
  linkedin_icon,
  sun_icon,
  moon_icon,
  phone_icon,
  hero_team,
}

export default assets

export const coursesData = [
  {
    title: 'Frontend development',
    description: 'Learn HTML, CSS, JavaScript and React to build interfaces people love.',
    icon: 'frontend',
  },
  {
    title: 'Backend development',
    description: 'Master Node.js, databases and APIs that power real applications.',
    icon: 'backend',
  },
  {
    title: 'Mobile app development',
    description: 'Build native-feeling apps for iOS and Android with React Native.',
    icon: 'mobile',
  },
  {
    title: 'Data science',
    description: 'Work with Python, data analysis and machine learning fundamentals.',
    icon: 'data',
  },
]

export const projectsData = [
  {
    image: project_ufuq_ecommerce,
    track: 'Frontend track',
    title: 'Ufuq — e-commerce storefront',
    description: 'A capstone storefront with a responsive catalogue, instant live-update search and a full cart flow.',
    tags: ['React.js', 'Tailwind CSS'],
  },
  {
    image: project_ufuq_analytics,
    track: 'Backend track',
    title: 'Ufuq — analytics dashboard',
    description: 'A capstone dashboard surfacing live traffic, revenue metrics and conversion flow, with instant alerts and technical reports.',
    tags: ['Python', 'Django', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    image: project_nabd_fitness,
    track: 'Mobile Development bootcamp',
    title: 'Nabd — fitness tracking app',
    description: 'A bootcamp project that tracks daily activity, sets personal goals and sends custom notifications.',
    tags: ['Flutter', 'Swift', 'Dart', 'Firebase'],
  },
  {
    image: project_balaghati_publishing,
    track: 'Full-Stack track',
    title: 'Balaghati — advanced publishing platform',
    description: 'A capstone platform with a multi-level CMS, performance analytics, SEO tooling and social sharing integration.',
    tags: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    image: project_tawasol_social,
    track: 'Mobile Development track',
    title: 'Tawasol — social feed app',
    description: 'A capstone app with a dynamic news feed, profile management, reactions and real-time notifications.',
    tags: ['Flutter', 'Dart', 'Firebase', 'UI/UX'],
  },
]

export const graduatesData = [
  {
    image: grad_yara_ahmad,
    name: 'Yara Ahmad',
    role: 'Frontend Developer',
    company: 'Google',
    companyUrl: 'https://careers.google.com/',
    salary: '$2,400 / month',
    completed: 'Frontend Development',
    phone: '+970 59 123 4501',
  },
  {
    image: grad_kareem_hasan,
    name: 'Kareem Hasan',
    role: 'Backend Engineer',
    company: 'Microsoft',
    companyUrl: 'https://careers.microsoft.com/',
    salary: '$2,800 / month',
    completed: 'Backend Development',
    phone: '+970 59 123 4502',
  },
  {
    image: grad_lama_omar,
    name: 'Lama Omar',
    role: 'Mobile Developer',
    company: 'Spotify',
    companyUrl: 'https://www.lifeatspotify.com/',
    salary: '$2,200 / month',
    completed: 'Mobile App Development',
    phone: '+970 59 123 4503',
  },
  {
    image: grad_zaid_samir,
    name: 'Zaid Samir',
    role: 'Software Engineer',
    company: 'Meta',
    companyUrl: 'https://www.metacareers.com/',
    salary: '$3,100 / month',
    completed: 'Full-Stack Development',
    phone: '+970 59 123 4504',
  },
  {
    image: grad_nour_hani,
    name: 'Nour Hani',
    role: 'Data Analyst',
    company: 'Amazon',
    companyUrl: 'https://www.amazon.jobs/',
    salary: '$2,100 / month',
    completed: 'Data Science',
    phone: '+970 59 123 4505',
  },
  {
    image: grad_adam_sami,
    name: 'Adam Sami',
    role: 'Software Developer',
    company: 'GitHub',
    companyUrl: 'https://github.careers/',
    salary: '$2,500 / month',
    completed: 'Frontend Development',
    phone: '+970 59 123 4506',
  },
]

export const reviewsData = [
  {
    image: review_ahmad_khalil,
    name: 'Ahmad Khalil',
    role: 'Frontend graduate',
    quote: 'The projects made the difference. I finished the track with a portfolio I was proud to show in interviews.',
  },
  {
    image: review_sara_nasser,
    name: 'Sara Nasser',
    role: 'Full-Stack graduate',
    quote: 'The mentors did not just explain the code: they reviewed it with us and taught us how developers actually work.',
  },
  {
    image: review_omar_saleh,
    name: 'Omar Saleh',
    role: 'Data science graduate',
    quote: 'I started with almost no Python experience and ended with a complete project and a clear learning roadmap.',
  },
]

export const teamData = [
  { name: 'Nabil Haddad', title: 'Founder & lead instructor', image: team_nabil_haddad },
  { name: 'Rana Khalil', title: 'Frontend instructor', image: team_rana_khalil },
  { name: 'Lina Abu Zaid', title: 'Backend instructor', image: team_lina_abu_zaid },
  { name: 'Omar Nasser', title: 'Data science instructor', image: team_omar_nasser },
  { name: 'Dana Sabri', title: 'Career coach', image: team_dana_sabri },
  { name: 'Maha Darwish', title: 'Program manager', image: team_maha_darwish },
  { name: 'Yousef Salameh', title: 'Mobile dev instructor', image: team_yousef_salameh },
  { name: 'Salma Odeh', title: 'Student success lead', image: team_salma_odeh },
]
