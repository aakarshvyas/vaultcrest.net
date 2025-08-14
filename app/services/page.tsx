'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ServicesPageScene3D from '@/components/3D/ServicesPageScene3D'
import PerformanceOptimizer from '@/components/PerformanceOptimizer'
import { 
  Code, 
  Smartphone, 
  Cloud, 
  TrendingUp, 
  Users, 
  Shield, 
  Database,
  Globe,
  Zap,
  CheckCircle,
  ArrowRight,
  Star,
  Layers,
  Cpu,
  Lock,
  BarChart3
} from 'lucide-react'

export default function Services() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [servicesRef, servicesInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [processRef, processInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [techRef, techInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const services = [
    {
      id: 'web-development',
      icon: Code,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices.',
      features: [
        'Responsive Design',
        'Progressive Web Apps',
        'E-commerce Solutions',
        'Content Management Systems',
        'API Development',
        'Performance Optimization'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
      process: [
        'Requirements Analysis',
        'UI/UX Design',
        'Development & Testing',
        'Deployment & Launch',
        'Maintenance & Support'
      ]
    },
    {
      id: 'mobile-apps',
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
      features: [
        'Native iOS Development',
        'Native Android Development',
        'Cross-platform Solutions',
        'App Store Publishing',
        'Push Notifications',
        'Offline Functionality'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'AWS Amplify'],
      process: [
        'Platform Strategy',
        'Design & Prototyping',
        'Development & Testing',
        'App Store Submission',
        'Post-launch Support'
      ]
    },
    {
      id: 'cloud-solutions',
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services for modern businesses.',
      features: [
        'Cloud Migration',
        'Serverless Architecture',
        'DevOps & CI/CD',
        'Security & Compliance',
        'Cost Optimization',
        'Disaster Recovery'
      ],
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform'],
      process: [
        'Cloud Assessment',
        'Architecture Design',
        'Migration Planning',
        'Implementation',
        'Optimization & Monitoring'
      ]
    },
    {
      id: 'digital-transformation',
      icon: TrendingUp,
      title: 'Digital Transformation',
      description: 'End-to-end digital transformation strategies to modernize your business.',
      features: [
        'Process Automation',
        'Data Analytics',
        'Legacy System Migration',
        'Change Management',
        'Digital Strategy',
        'Performance Monitoring'
      ],
      technologies: ['RPA', 'Machine Learning', 'Data Warehousing', 'BI Tools', 'APIs', 'Microservices'],
      process: [
        'Digital Assessment',
        'Strategy Development',
        'Implementation Planning',
        'Execution & Training',
        'Continuous Improvement'
      ]
    },
    {
      id: 'it-consulting',
      icon: Users,
      title: 'IT Consulting',
      description: 'Strategic technology consulting to align IT with your business objectives.',
      features: [
        'Technology Strategy',
        'Architecture Design',
        'Performance Optimization',
        'Security Audits',
        'Technology Selection',
        'Vendor Management'
      ],
      technologies: ['Enterprise Architecture', 'Security Frameworks', 'Performance Tools', 'Monitoring Solutions'],
      process: [
        'Business Analysis',
        'Technology Assessment',
        'Strategy Development',
        'Implementation Planning',
        'Ongoing Advisory'
      ]
    },
    {
      id: 'cybersecurity',
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and data.',
      features: [
        'Security Assessment',
        'Penetration Testing',
        'Compliance & Governance',
        'Incident Response',
        'Security Training',
        'Threat Monitoring'
      ],
      technologies: ['SIEM', 'EDR', 'Firewalls', 'VPN', 'Encryption', 'IAM'],
      process: [
        'Security Assessment',
        'Vulnerability Analysis',
        'Security Implementation',
        'Monitoring & Testing',
        'Ongoing Security'
      ]
    }
  ]

  const technologies = [
    { name: 'Frontend', items: ['React', 'Next.js', 'Vue.js', 'Angular', 'TypeScript'] },
    { name: 'Backend', items: ['Node.js', 'Python', 'Java', 'C#', 'Go', 'PHP'] },
    { name: 'Mobile', items: ['React Native', 'Flutter', 'Swift', 'Kotlin'] },
    { name: 'Cloud', items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes'] },
    { name: 'Database', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch'] },
    { name: 'DevOps', items: ['Git', 'CI/CD', 'Terraform', 'Ansible', 'Jenkins'] }
  ]

  const processSteps = [
    {
      number: '01',
      title: 'Discovery & Planning',
      description: 'We start by understanding your business needs, goals, and technical requirements.',
      icon: BarChart3
    },
    {
      number: '02',
      title: 'Design & Architecture',
      description: 'Our team creates detailed technical specifications and user experience designs.',
      icon: Layers
    },
    {
      number: '03',
      title: 'Development & Testing',
      description: 'We build your solution using agile methodologies with continuous testing.',
      icon: Cpu
    },
    {
      number: '04',
      title: 'Deployment & Launch',
      description: 'We deploy your solution with proper monitoring and performance optimization.',
      icon: Zap
    },
    {
      number: '05',
      title: 'Support & Maintenance',
      description: 'We provide ongoing support, updates, and maintenance to ensure optimal performance.',
      icon: Shield
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-accent-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent-100 text-accent-700 text-sm font-medium">
                <Star className="w-4 h-4 mr-2" />
                Our Services
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Comprehensive{' '}
                <span className="gradient-text">IT Solutions</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                From web development to digital transformation, we offer a complete suite of 
                technology services designed to help your business thrive in the digital age.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3D Services Showcase Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
              Our Services
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Explore our comprehensive range of IT services designed to transform 
              your business and drive digital innovation.
            </p>
          </motion.div>

                     <PerformanceOptimizer 
             className="h-[600px] w-full"
             fallback={
               <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900 to-primary-800">
                 <div className="text-center">
                   <h3 className="text-2xl font-bold text-white mb-4">Our Services</h3>
                   <p className="text-white/80">Interactive 3D experience not available on this device.</p>
                 </div>
               </div>
             }
           >
             <ServicesPageScene3D />
           </PerformanceOptimizer>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={servicesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive range of IT services is designed to meet all your technology needs.
            </p>
          </motion.div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-8 md:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Service Header */}
                  <div className="lg:col-span-1">
                    <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-lg flex items-center justify-center mb-6">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                  </div>

                  {/* Features */}
                  <div className="lg:col-span-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h4>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-gray-600">
                          <CheckCircle className="w-5 h-5 text-accent-500 mr-3 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="lg:col-span-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Process */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Our Process</h4>
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    {service.process.map((step, stepIndex) => (
                      <div key={stepIndex} className="text-center">
                        <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-white font-bold text-sm">{stepIndex + 1}</span>
                        </div>
                        <p className="text-sm text-gray-600">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section ref={processRef} className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={processInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a proven methodology that ensures successful project delivery 
              and maximum value for your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                animate={processInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-accent-600 mb-2">{step.number}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section ref={techRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={techInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technologies We Use
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage cutting-edge technologies to build robust, scalable, and future-proof solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 20 }}
                animate={techInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-6">{tech.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {tech.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90">
              Let's discuss your project requirements and find the perfect solution for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-accent-600 px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-200 flex items-center justify-center"
              >
                Start Your Project
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-accent-600 transition-all duration-200"
              >
                Schedule Consultation
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
