import type { ContentBlockData } from '@/components/ContentBlock';
import type { TimelineItem } from '@/components/Timeline';
import profile_image from '../assets/Gemini_Generated_Image_cimca7cimca7cimc 2.png'

export const heroData = {
  name: 'Hi I\'m Mohan Kumar H R',
  projectName: 'Remote Work Platform - teamweave',
  description:
    'The platform enables remote teams to collaborate through task management, communication, and team organization. It demonstrates modern distributed system architecture using microservices and real-time technologies.',
  avatarUrl: 'https://-avatar-url.com/avatar.jpg',
};

export const summaryData = {
  description:
    'The Remote Work Collaboration Platform is a scalable microservices-based system designed to support remote team collaboration through task management, real-time communication, and secure authentication. The platform uses a distributed architecture with independent Spring Boot microservices, an Nginx API gateway, Kafka-based event-driven communication, WebSocket-based real-time messaging, and Dockerized deployment on AWS EC2. The system demonstrates modern backend engineering practices such as microservices design, asynchronous communication, containerization, and CI/CD automation.',
  highlights: [
    { value: '6', label: 'Services' },
    { value: '100%', label: 'Responsive' },
    { value: '5', label: 'Milestones' },
    { value: 'Open', label: 'Source Code' },
  ],
};

export const contentBlocks: ContentBlockData[] = [
  {
    heading: 'Overview',
    subheading: 'The Big Picture',
    text: 'The Remote Work Collaboration Platform is a microservices-based system designed to support collaboration among distributed teams. It enables users to manage teams, assign tasks, and communicate in real time while maintaining secure authentication and scalable architecture. The platform is built using modern distributed system practices and cloud-native technologies.',
    bulletPoints: ['Built using React (frontend) and Spring Boot microservices (backend)',
      'Uses Nginx as an API Gateway to route requests to different services',
      'Implements event-driven communication using Apache Kafka',
      'Supports real-time chat and typing indicators using WebSockets',
      'Implements JWT-based authentication with a shared authentication dependency',
      'Services are containerized using Docker and deployed on AWS EC2',
      'Integrates CI/CD pipeline using GitHub Actions',
      'Uses Aiven-managed MySQL and Kafka for cloud infrastructure'
    ],
  },
  {
    heading: 'Architecture',
    subheading: 'System Design',
    text: 'The project follows a modular, microservices-inspired architecture ensuring scalability and maintainability across all layers.',
    bulletPoints: ['Frontend: React app deployed on Netlify interacting with backend via HTTPS',
      'API Gateway: Nginx routes requests to respective microservices and handles SSL',
      'Microservices: Six independent services (Auth, User, Team, Task, Chat, Call)',
      'Authentication: JWT-based security with a shared authentication dependency',
      'Event Communication: Kafka enables asynchronous inter-service communication',
      'CI/CD: GitHub Actions builds, pushes Docker images, and automates deployment',
      'Deployment: Dockerized services deployed on AWS EC2',
      'Database & Messaging: Aiven-managed MySQL and Kafka for scalable infrastructure'
    ],
    imageUrl: 'Architecture'
  },
  {
    heading: 'ER Diagram',
    subheading: 'Data Modeling',
    text: 'The entity-relationship diagram maps out all major entities, their attributes, and relationships that power the application logic.',
    bulletPoints: ['Users', 'Projects', 'Tasks & Assignments'],
    imageUrl: 'ER Diagram'
  },
  {
    heading: 'Chat & Real-Time Features',
    subheading: 'Instant Communication',
    text: 'Real-time communication is a core feature of the platform, enabling users to chat and collaborate seamlessly. The chat service uses WebSockets to provide instant messaging and typing indicators, enhancing the user experience.',
    bulletPoints: ['Real-time chat with WebSockets', 'Typing indicators for enhanced communication', 'Persistent chat history for ongoing conversations'],
  },
  {
    heading: 'Core Features',
    subheading: 'What It Can Do',
    text: 'A breakdown of the core features that make this project stand out, each carefully designed for usability and performance.',
    bulletPoints: ['Sign up and log in securely using email, password, and OTP verification',
      'Manage profile by updating personal details, role, and profile picture',
      'Create and join teams to collaborate with other users',
      'Add or remove team members and manage roles within a team',
      'Create projects under teams to organize work',
      'Create, assign, and track tasks with status, priority, and deadlines',
      'View tasks assigned to them and update progress',
      'Chat in real-time with team members or individuals',
      'See typing indicators while others are typing',
      'Access previous chat messages anytime',
      'Start or join video calls/meetings for team discussions',
      'Schedule meetings with team members',
      'Receive updates on tasks, team activities, and messages (via system events)',
      'Use a single platform to manage communication, tasks, and collaboration efficiently'
    ],
  },
  {
    heading: 'Tech Stack',
    subheading: 'Tools & Frameworks',
    text: 'Built with a modern, battle-tested stack to ensure performance, developer experience, and long-term support.',
    bulletPoints: [
      'Frontend: React.js (deployed on Netlify) for building a responsive user interface',
      'Backend: Java with Spring Boot for developing microservices-based REST APIs',
      'API Gateway: Nginx for request routing and SSL termination',
      'Authentication: JWT-based security with a shared authentication dependency across services',
      'Real-Time Communication: WebSockets for chat and live interactions',
      'Messaging System: Apache Kafka for event-driven inter-service communication',
      'Database: MySQL (Aiven managed service) for persistent data storage',
      'Containerization: Docker for packaging and running microservices',
      'Cloud & Deployment: AWS EC2 for hosting backend services',
      'CI/CD: GitHub Actions for automated build, Docker image creation, and deployment',
      'Version Control: Git and GitHub for source code management'
    ],
  },
  {
    heading: 'Implementation',
    subheading: 'How It Was Built',
    text: 'A step-by-step walkthrough of the development process, from initial setup to final deployment.',
    bulletPoints: [
      'Set up React frontend and Spring Boot microservices with initial configurations',
      'Designed the database schema and created the ER diagram',
      'Implemented JWT-based authentication and user management',
      'Developed core features like team management, task management, and real-time chat',
      'Integrated Nginx as an API Gateway to route requests to respective services',
      'Implemented event-driven communication using Apache Kafka for asynchronous processing',
      'Containerized all services using Docker and created Dockerfiles',
      'Deployed backend services on AWS EC2 and frontend on Netlify',
      'Set up CI/CD pipeline using GitHub Actions for automated builds and deployments',
      'Conducted testing and debugging to ensure stability and performance'
    ],
  },
  {
    heading: 'Challenges & Learnings',
    subheading: 'Growth Through Obstacles',
    text: 'Every project comes with challenges. Here are the key obstacles encountered and the valuable lessons learned along the way.',
    bulletPoints: ['Designing a microservices architecture from scratch helped me understand service separation, scalability, and real-world system design',
      'Faced challenges in inter-service communication, which led to learning and implementing Kafka-based event-driven architecture',
      'Implementing JWT authentication across multiple services was complex, leading to the creation of a shared authentication dependency',
      'Handling WebSocket connections with JWT via handshake interceptors improved my understanding of secure real-time systems',
      'Building real-time chat with typing indicators taught me session management and low-latency communication',
      'Implementing the video call feature helped me understand signaling and real-time communication concepts',
      'Managing Docker containers and deployment on AWS EC2 gave hands-on experience with cloud infrastructure and debugging production issues',
      'Setting up CI/CD using GitHub Actions helped me learn automation, build pipelines, and continuous deployment'],
  },
];

export const timelineItems: TimelineItem[] = [
  {
    title: 'Project Planning & Architecture Design',
    date: 'Month 1',
    description: 'Defined project scope, designed microservices architecture, and selected tech stack including React, Spring Boot, Kafka, and AWS.'
  },
  {
    title: 'Core Backend Development',
    date: 'Month 2',
    description: 'Developed core microservices (auth, user, team) with REST APIs and implemented JWT-based authentication.'
  },
  {
    title: 'Feature Development & Integration',
    date: 'Month 3–5',
    description: 'Built task management, real-time chat with WebSockets, typing indicators, video call feature, and integrated Kafka for inter-service communication.'
  },
  {
    title: 'Deployment & Infrastructure Setup',
    date: 'Month 6',
    description: 'Containerized services using Docker, deployed on AWS EC2, configured Nginx API Gateway, and set up CI/CD with GitHub Actions.'
  },
  {
    title: 'Testing, Optimization & Enhancements',
    date: 'Month 7',
    description: 'Performed end-to-end testing, fixed bugs, optimized performance, implemented HTTPS, and refined system stability.'
  }
];

export const projectLinks = {
  liveUrl: 'https://teamweave.netlify.app/',
  githubUrl: 'https://github.com/mohankumarhr/remote-work-platform',
};

export const socialLinks = {
  github: 'https://github.com/mohankumarhr/',
  linkedin: 'https://www.linkedin.com/in/mohan-kumar-hr-a3008a24a/',
  twitter: 'https://x.com/MOHANKU35432148',
  portfolio: 'https://mohankumar.tech/',
};
