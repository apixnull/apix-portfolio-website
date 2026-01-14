'use client'

import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import {
  EnvelopeIcon,
  MapPinIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  WrenchScrewdriverIcon,
  CloudIcon,
  DevicePhoneMobileIcon,
  ServerIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline'
import Image from 'next/image'


const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
]

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gray-900/80 backdrop-blur-md">
      <nav aria-label="Global" className="container mx-auto flex items-center justify-between p-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="#home" className="-m-1.5 p-1.5">
            <div className="flex items-center gap-2">
              <CodeBracketIcon className="h-8 w-8 text-indigo-400" />
              <span className="text-xl font-bold text-white">JC Portfolio</span>
            </div>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-200 hover:text-indigo-400 transition-colors"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-gray-300 hover:text-indigo-400 transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a
            href="/resume.pdf"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
          >
            Download CV
          </a>
        </div>
      </nav>
      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-50" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm">
          <div className="flex items-center justify-between">
            <a href="#home" className="-m-1.5 p-1.5">
              <div className="flex items-center gap-2">
                <CodeBracketIcon className="h-8 w-8 text-indigo-400" />
                <span className="text-xl font-bold text-white">JC Portfolio</span>
              </div>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-200 hover:text-indigo-400 transition-colors"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-800">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-medium text-white hover:bg-gray-800 transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              <div className="py-6">
                <a
                  href="/resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold text-white hover:bg-gray-800 transition-colors"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  )
}

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 bg-linear-to-r from-gray-900 via-gray-900 to-purple-900/20 -z-10" />

      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 mb-6">
              <div className="h-2 w-2 rounded-full bg-indigo-400 animate-pulse"></div>
              <span className="text-sm font-medium text-gray-300">Available for work</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-white">Hi, I&apos;m </span>
              <span className="text-transparent bg-linear-to-r from-indigo-400 to-purple-400 bg-clip-text">
                Jasper Cesa
              </span>
            </h1>

            <h2 className="mt-4 text-xl md:text-2xl lg:text-3xl font-semibold text-gray-300">
              Full Stack Developer
            </h2>

            <p className="mt-6 text-lg text-gray-400 max-w-xl">
              Specializing in web & mobile development with expertise in modern frameworks,
              AI integration, and practical solutions for real-world problems.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all hover:scale-105"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-gray-800/50 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700 transition-all hover:scale-105"
              >
                <EnvelopeIcon className="h-4 w-4" />
                Contact Me
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-700 bg-transparent px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-gray-800/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-700 transition-all hover:scale-105"
              >
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column - Profile Picture */}
          <div className="relative lg:flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-linear-to-r from-indigo-600/20 to-purple-600/20 rounded-full blur-xl"></div>
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-gray-800 shadow-2xl mx-auto">
                    <Image
                      src="/pic.jpg"
                      alt="Jasper Cesa - Full Stack Developer"
                      width={400}
                      height={400}
                      className="w-full h-full object-cover"
                      priority
                    />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const SkillsSection = () => {
  const mainSkills = [
    {
      category: 'Frontend Development',
      skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'HTML5/CSS3', 'TypeScript', 'Tailwind CSS', 'Shadcn/UI', 'Daisy UI'],
      icon: <CodeBracketIcon className="h-6 w-6" />
    },
    {
      category: 'Backend Development',
      skills: ['Node.js', 'Python (Django, Jinja)', '.NET C# MVC', 'REST APIs', 'Webhooks', 'API Integration'],
      icon: <ServerIcon className="h-6 w-6" />
    },
    {
      category: 'Mobile Development',
      skills: ['Flutter', 'React Native', 'Cross-platform Apps', 'Mobile UI/UX'],
      icon: <DevicePhoneMobileIcon className="h-6 w-6" />
    },
    {
      category: 'Database & DevOps',
      skills: ['PostgreSQL', 'SQLite', 'SQL Server', 'Render/Railway Deployment', 'Basic CI/CD'],
      icon: <CloudIcon className="h-6 w-6" />
    },
    {
      category: 'AI & Tools',
      skills: ['Flowise RAG Chatbots', 'ChatGPT/Claude/DeepSeek', 'Cursor AI Assistant', 'API Keys Management'],
      icon: <ChatBubbleLeftRightIcon className="h-6 w-6" />
    },
    {
      category: 'Testing & Security',
      skills: ['Postman/Insomnia', 'PicoCTF Basics', 'Information Security Concepts', 'API Testing'],
      icon: <ShieldCheckIcon className="h-6 w-6" />
    },
  ]

  const theoreticalKnowledge = [
    'Object-Oriented Programming (OOP)',
    'Algorithms & Data Structures',
    'Cisco Networking Fundamentals',
    'System Unit Hardware Knowledge',
    'Switching & Routing Essentials',
    'Computer Architecture Basics'
  ]

  return (
    <section id="skills" className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Focused expertise in modern web and mobile development with practical experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mainSkills.map((category) => (
            <div key={category.category} className="bg-gray-800/30 border border-gray-700 rounded-xl p-6 hover:border-indigo-500/30 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-500/20 rounded-lg">
                  <div className="text-indigo-400">
                    {category.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-gray-900/50 text-gray-300 text-sm rounded-full border border-gray-700 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Theoretical Knowledge */}
        <div className="bg-gray-800/20 border border-gray-700 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-white mb-6 text-center">
            Theoretical Knowledge & Fundamentals
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {theoreticalKnowledge.map((knowledge, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-900/30 rounded-lg">
                <div className="h-2 w-2 rounded-full bg-indigo-400 mt-2"></div>
                <span className="text-gray-300">{knowledge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const CertificationsSection = () => {
  const certifications = [
    {
      title: 'Cisco - Introduction to Computer Networks',
      issuer: 'Cisco Networking Academy',
      date: '2023',
      description: 'Fundamental networking concepts, protocols, and network architecture',
      image: '/c1.png',
      pdf: '/certificate1.pdf'
    },
    {
      title: 'Cisco - Switching & Routing Essentials',
      issuer: 'Cisco Networking Academy',
      date: '2023',
      description: 'LAN switching technologies, routing concepts, and VLAN configuration',
      image: '/c2.png',
      pdf: '/certificate2.pdf'
    },
    {
      title: 'PicoCTF - Cybersecurity Basics',
      issuer: 'Carnegie Mellon University',
      date: '2023',
      description: 'Basic information security concepts and practical security challenges',
      image: '/pico.png'
    }
  ]

  return (
    <section id="certifications" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Certifications
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional certifications validating technical expertise and knowledge
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-gray-800/30 border border-gray-700 rounded-2xl p-6 hover:border-indigo-500/50 transition-all hover:scale-105">
              <div className="h-40 bg-linear-to-r from-indigo-500/10 to-purple-500/10 rounded-xl mb-4 flex items-center justify-center">
                {cert.image ? (
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={240}
                    height={160}
                    className="object-contain"
                  />
                ) : (
                  <DocumentTextIcon className="h-16 w-16 text-indigo-400" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{cert.title}</h3>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-400">{cert.issuer}</span>
                <span className="text-sm text-indigo-400">{cert.date}</span>
              </div>
              <p className="text-gray-400 text-sm">{cert.description}</p>
              {cert.pdf ? (
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-indigo-400 hover:text-indigo-300 text-sm font-medium"
                >
                  View Certificate →
                </a>
              ) : (
                <button className="mt-4 text-indigo-400 hover:text-indigo-300 text-sm font-medium">
                  View Certificate →
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16 bg-liniear-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-indigo-500/20 rounded-lg">
              <AcademicCapIcon className="h-8 w-8 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">Education</h3>
              <p className="text-gray-400">University of Cebu</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-semibold text-white mb-2">Bachelor of Science in Information Technology</h4>
              <p className="text-gray-400">Year 4 Student</p>
              <p className="text-gray-400 mt-2">Expected Graduation: 2024</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-400"></div>
                <span className="text-gray-300">Web & Mobile Development Track</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-400"></div>
                <span className="text-gray-300">Networking & Security Fundamentals</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-indigo-400"></div>
                <span className="text-gray-300">Software Engineering Principles</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const WhatIDoSection = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Build and deploy complete web solutions',
      icon: <GlobeAltIcon className="h-8 w-8" />,
      details: [
        'Static websites with customer support chatbots',
        'Full-stack applications with cloud databases',
        'Image/file storage integration',
        'Domain & hosting setup',
        'Basic AI implementation'
      ]
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform mobile solutions',
      icon: <DevicePhoneMobileIcon className="h-8 w-8" />,
      details: [
        'Basic Flutter/React Native apps',
        'Mobile-first responsive design',
        'App deployment to stores',
        'Basic push notifications'
      ]
    },
    {
      title: 'Technical Support',
      description: 'Computer & software assistance',
      icon: <WrenchScrewdriverIcon className="h-8 w-8" />,
      details: [
        'Software installation & setup',
        'Basic computer troubleshooting',
        'Antivirus installation & setup',
        'System maintenance guidance'
      ]
    },
    {
      title: 'API & Integration',
      description: 'Connect systems and services',
      icon: <ServerIcon className="h-8 w-8" />,
      details: [
        'REST API endpoints development',
        'Webhook implementation',
        'Real-time chatbot integration',
        'Third-party API integration'
      ]
    }
  ]

  const technicalKnowledge = [
    {
      title: 'Networking Basics',
      icon: <CloudIcon className="h-6 w-6" />,
      items: [
        'Cisco switching & routing concepts',
        'RJ45 cable crimping & testing',
        'Basic network troubleshooting',
        'Wi-Fi setup & configuration'
      ]
    },
    {
      title: 'Security Fundamentals',
      icon: <ShieldCheckIcon className="h-6 w-6" />,
      items: [
        'PicoCTF security concepts',
        'Antivirus software installation',
        'Basic threat awareness',
        'Secure password practices'
      ]
    },
    {
      title: 'Deployment & Cloud',
      icon: <CloudIcon className="h-6 w-6" />,
      items: [
        'Render/Railway deployment',
        'Basic CI/CD setup',
        'Cloud storage integration',
        'Database migration'
      ]
    }
  ]

  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What I Do
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            Practical solutions for businesses and individuals, focusing on real-world applications and learning opportunities
          </p>
        </div>

        {/* Main Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-800/30 border border-gray-700 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="mb-5">
                <div className="p-3 bg-linear-to-br from-indigo-500/20 to-purple-500/20 rounded-xl inline-block">
                  <div className="text-indigo-400">
                    {service.icon}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{service.description}</p>

              <ul className="space-y-2">
                {service.details.map((detail, idx) => (
                  <li key={idx} className="text-sm text-gray-300 flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Technical Knowledge */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-white mb-8 text-center">
            Additional Technical Knowledge
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {technicalKnowledge.map((category, index) => (
              <div
                key={index}
                className="bg-gray-800/20 border border-gray-700 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-indigo-500/20 rounded-lg">
                    <div className="text-indigo-400">
                      {category.icon}
                    </div>
                  </div>
                  <h4 className="text-lg font-semibold text-white">{category.title}</h4>
                </div>
                <ul className="space-y-2">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-300">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Internship Focus */}
        <div className="bg-linear-to-r from-gray-800/40 to-indigo-900/20 border border-indigo-500/30 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-2">Currently Seeking Internship</h3>
              <p className="text-gray-300">
                Willing to work <span className="text-indigo-300 font-semibold">for free</span> to gain hands-on experience
              </p>
              <p className="text-gray-400 mt-2">
                Looking for opportunities to contribute while learning from experienced professionals
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-full">
                Eager to Learn
              </span>
              <span className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-full">
                Quick Adaptability
              </span>
              <span className="px-4 py-2 bg-indigo-700 text-white text-sm font-medium rounded-full">
                Hands-on Experience
              </span>
            </div>
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-indigo-400 mt-2"></div>
              <p className="text-gray-300">Open to web development, mobile app, or AI projects</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-indigo-400 mt-2"></div>
              <p className="text-gray-300">Available for remote or Cebu-based opportunities</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-indigo-400 mt-2"></div>
              <p className="text-gray-300">Ready to start immediately and commit to project timelines</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-indigo-400 mt-2"></div>
              <p className="text-gray-300">Interested in both technical and non-technical learning opportunities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Student Attendance System',
      description: 'Hardware-integrated attendance checker using camera and facial recognition',
      technologies: ['Python', 'OpenCV', 'Flask', 'PostgreSQL'],
      github: 'https://github.com/yourusername/attendance-system',
      features: ['Camera integration', 'Real-time tracking', 'Automated reporting', 'Hardware interface'],
      image: '/attendance-system.jpg'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with modern UI and secure payment integration',
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
      github: 'https://github.com/yourusername/ecommerce-platform',
      features: ['Responsive design', 'Payment processing', 'Admin dashboard', 'User authentication'],
      image: '/ecommerce.jpg'
    },
    {
      title: 'AI Chatbot with RAG',
      description: 'Intelligent chatbot using Flowise with Retrieval Augmented Generation',
      technologies: ['Flowise', 'Next.js', 'OpenAI API', 'Vector Database'],
      github: 'https://github.com/yourusername/ai-chatbot',
      features: ['Context-aware responses', 'Document retrieval', 'Multi-language support', 'Custom training'],
      image: '/chatbot.jpg'
    },
    {
      title: 'Mobile Task Manager',
      description: 'Cross-platform mobile app for task management and productivity',
      technologies: ['Flutter', 'Firebase', 'GetX', 'SQLite'],
      github: 'https://github.com/yourusername/task-manager',
      features: ['Offline support', 'Push notifications', 'Sync across devices', 'Custom themes'],
      image: '/task-manager.jpg'
    }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Practical applications of my skills in web and mobile development
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/30 border border-gray-700 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:scale-105"
            >
              <div className="h-48 bg-linear-to-r from-indigo-500/10 to-purple-500/10 flex items-center justify-center">
                <div className="text-center p-4">
                  <BriefcaseIcon className="h-12 w-12 text-indigo-400 mx-auto mb-2" />
                  <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-900/50 text-gray-300 text-sm rounded-full border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-2 mb-6">
                  {project.features.slice(0, 3).map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-400"></div>
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium"
                >
                  <span>View on GitHub</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const ContactSection = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
  }

  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Interested in collaborating? Let&apos;s discuss your project!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-800 rounded-lg">
                    <EnvelopeIcon className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white">jcesa@example.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gray-800 rounded-lg">
                    <MapPinIcon className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">Cebu, Philippines</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-white mb-4">Preferred Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {['React/Next.js', 'Node.js', 'Flutter', 'Python/Django', '.NET C#', 'PostgreSQL'].map((tech) => (
                    <span key={tech} className="px-3 py-1.5 bg-indigo-500/10 text-indigo-300 text-sm rounded-full border border-indigo-500/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

const Page = () => {
  return (
    <div className="bg-gray-900 min-h-screen">
      <Header />
      <HeroSection />
      <SkillsSection />
      <CertificationsSection />
      <WhatIDoSection />
      <ProjectsSection />
      <ContactSection />

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-2">
                <CodeBracketIcon className="h-6 w-6 text-indigo-400" />
                <span className="text-lg font-bold text-white">Jasper Cesa</span>
              </div>
              <p className="text-gray-400 text-sm mt-2">BSIT Student & Full Stack Developer</p>
              <p className="text-gray-400 text-sm mt-1">© {new Date().getFullYear()} All rights reserved.</p>
            </div>
            <div className="flex gap-6">
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors">
                GitHub
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-sm transition-colors">
                LinkedIn
              </a>
              <a href="/resume.pdf" className="text-gray-400 hover:text-white text-sm transition-colors">
                Resume
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Page