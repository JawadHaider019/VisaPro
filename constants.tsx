
import { FAQItem, ServiceItem } from './types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'study',
    title: 'Study in Finland',
    description: 'Higher education in the world’s happiest country. Discover why Finland is the premier destination for your academic journey.',
    icon: 'GraduationCap'
  },
  {
    id: 'family',
    title: 'Family Ties',
    description: 'One of the simplest ways to migrate. We specialize in uniting families in Finland with seamless residence permit applications.',
    icon: 'Users'
  },
  {
    id: 'work',
    title: 'Work Immigration',
    description: 'Dedicated support for specialists, researchers, and seasonal workers seeking professional opportunities in Finland.',
    icon: 'Briefcase'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Can I work and study at the same time?",
    answer: "Yes, students in Finland can work 25–30 hours per week during the semester and full-time (37.5 hours) during summer breaks."
  },
  {
    question: "What is the monthly cost of living?",
    answer: "Living costs vary by city, but typically range between €700 to €1,000 per month including rent, food, and transport."
  },
  {
    question: "I am in Finland and want to invite my spouse. Is it possible?",
    answer: "Yes, family reunification is possible for spouses. We can guide you through the residence permit process based on family ties."
  },
  {
    question: "Can my parents be granted a Finnish residence permit?",
    answer: "Generally, residence permits are granted to nuclear family members (spouse/children). Other relatives require specific dependencies, which we can evaluate."
  },
  {
    question: "Can I come to Finland on visit visa and find job afterward?",
    answer: "While you can search for jobs, you must apply for a residence permit based on employment before you start working. Switching from a visit visa requires specific legal steps."
  },
  {
    question: "Can I study with an employee’s residence permit?",
    answer: "Yes, you are permitted to study in Finland even if your primary residence permit is based on work."
  },
  {
    question: "Do I need IELTS or TOEFL to study in Finland?",
    answer: "Most Finnish higher education institutions require proof of English proficiency, typically through IELTS or TOEFL, though exemptions exist for some programs."
  }
];
