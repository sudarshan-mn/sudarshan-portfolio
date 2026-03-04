import complaintSlaImg from '../assets/projects/enterprise-complaint.png'
import bookingPlatformImg from '../assets/projects/booking-platform.png'
import studentManagementImg from '../assets/projects/student-management.png'

export const portfolio = {
  name: 'Sudarshan M N',
  title: 'Java Full Stack Developer',
  location: 'Bangalore, India',
  phone: '+91 7349552459',
  email: 'sudarshan.mn2004@gmail.com',
  tagline:
    'Backend-focused Java Full Stack Developer building secure and scalable web applications.',
  links: {
    linkedin: 'https://www.linkedin.com/in/sudarshan-m-n/',
    github: 'https://github.com/sudarshan-mn',
    leetcode: 'https://leetcode.com/u/SUDARSHAN_MN/',
  },
  about: [
    'Backend-focused Java Full Stack Developer experienced in building scalable backend systems using Spring Boot, REST APIs, JWT authentication, and MySQL.',
    'I specialize in backend architecture, authentication systems, and REST API design. I enjoy building production-style backend systems and improving my skills through real-world projects.',
    'I have solved 170+ Data Structures and Algorithms problems on LeetCode and continuously work on strengthening my backend engineering and system design skills.',
  ],
  skills: [
    {
      group: 'Languages',
      items: ['Java', 'JavaScript', 'SQL'],
    },
    {
      group: 'Backend',
      items: [
        'Spring Boot',
        'REST APIs',
        'JWT Authentication',
        'Spring Security',
        'JPA',
        'Hibernate',
      ],
    },
    {
      group: 'Frontend',
      items: ['React', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      group: 'Database',
      items: ['MySQL'],
    },
    {
      group: 'Tools',
      items: [
        'Git',
        'GitHub',
        'Postman',
        'Swagger',
        'VS Code',
        'IntelliJ IDEA',
        'Docker',
      ],
    },
    {
      group: 'Concepts',
      items: ['Data Structures & Algorithms', 'System Design (Basics)'],
    },
  ],
  projects: [
    {
      title: 'Enterprise Complaint & SLA Management System',
      image: complaintSlaImg,
      description:
        'A production-style backend system designed to manage complaints with role-based access control and automated SLA tracking.',
      features: [
        'JWT Authentication',
        'Role-based access control with 5 roles (Admin, Customer, Engineer, Lead, Manager)',
        'SLA breach detection',
        'Complaint lifecycle tracking',
        'Escalation workflow',
        'Audit history tracking',
        'REST API architecture',
      ],
      tech: ['Spring Boot', 'Spring Security', 'JWT', 'React', 'MySQL', 'REST APIs'],
      repo:
        'https://github.com/sudarshan-mn/Enterprise-Complaint-SLA-Management-System-Backend',
    },
    {
      title: 'Airbnb-Inspired Booking Platform Backend',
      image: bookingPlatformImg,
      description:
        'A scalable backend system inspired by Airbnb that manages property listings and booking workflows through RESTful APIs.',
      features: [
        'Property listing management',
        'Booking workflow system',
        'Secure authentication',
        'Clean modular backend architecture',
        'REST API design',
      ],
      tech: ['Spring Boot', 'JWT Authentication', 'MySQL', 'REST APIs'],
      repo: 'https://github.com/sudarshan-mn/booking--platform-backend',
    },
    {
      title: 'Student Management System Backend',
      image: studentManagementImg,
      description:
        'A backend system designed to manage student information efficiently via REST APIs.',
      features: [
        'Student record management',
        'Create, update, delete student details',
        'RESTful API architecture',
        'Database integration for storing student information',
        'Clean backend structure',
      ],
      tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL'],
      repo: 'https://github.com/sudarshan-mn/studentmanagement-backend',
    },
  ],
  experience: [
    {
      role: 'Java Full Stack Developer Trainee',
      org: 'Tap Academy',
      duration: 'June 2025 – December 2025',
      points: [
        'Completed 6 months of intensive full stack training focused on backend development.',
        'Built backend applications using Spring Boot, REST APIs, and MySQL.',
        'Worked with Postman for API testing and Swagger for API documentation.',
        'Strengthened backend fundamentals and gained hands-on experience building production-style backend systems.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Engineering',
      field: 'Information Science and Engineering',
      org: 'Rajeev Institute of Technology',
      duration: '2021 – 2025',
      meta: 'CGPA: 7.5 / 10',
    },
    {
      degree: 'Pre-University Course',
      field: '',
      org: 'Vivekananda PU College',
      duration: 'Puttur, Karnataka',
      meta: 'Percentage: 75%',
    },
  ],
  certifications: [
    {
      title: 'Java Full Stack Development Certification',
      link:
        'https://www.linkedin.com/posts/sudarshan-m-n_javafullstack-fullstackdeveloper-javadeveloper-activity-7424418786017062912-ZWK6/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEib6OQBy5qHQr3heD05ZqsVINdKjiryKgc',
    },
    {
      title: 'AWS re/Start Certification',
      link: 'https://www.credly.com/badges/6d462f42-6f7c-4797-91fc-c15b74bce208',
    },
  ],
  achievements: [
    'Solved 170+ Data Structures and Algorithms problems on LeetCode.',
    'Strong experience solving problems across arrays, trees, and dynamic programming.',
    'Continuously practicing coding problems and improving backend engineering skills.',
  ],
}

