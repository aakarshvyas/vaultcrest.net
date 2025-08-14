'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { PortfolioScene3D } from '@/components/3D/Dynamic3DScene'
import PerformanceOptimizer from '@/components/PerformanceOptimizer'
import { 
  ExternalLink, 
  Github, 
  Star, 
  Filter,
  Code,
  Smartphone,
  Cloud,
  TrendingUp,
  Users,
  Shield
} from 'lucide-react'

export default function Portfolio() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [projectsRef, projectsInView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'cloud', name: 'Cloud Solutions' },
    { id: 'consulting', name: 'IT Consulting' }
  ]

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'A modern e-commerce platform built with Next.js and Stripe integration.',
      image: '/portfolio/ecommerce.jpg',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL', 'Tailwind CSS'],
      features: ['User Authentication', 'Payment Processing', 'Admin Dashboard', 'Inventory Management'],
      client: 'TechStore Inc.',
      duration: '3 months',
      results: '40% increase in sales, 60% faster checkout process',
      liveUrl: 'https://techstore.com',
      githubUrl: 'https://github.com/vaultcrest/techstore',
      icon: Code
    },
    {
      id: 2,
      title: 'Food Delivery App',
      category: 'mobile',
      description: 'Cross-platform mobile app for food delivery with real-time tracking.',
      image: '/portfolio/food-delivery.jpg',
      technologies: ['React Native', 'Firebase', 'Google Maps API', 'Redux'],
      features: ['Real-time Tracking', 'Push Notifications', 'Payment Integration', 'Restaurant Dashboard'],
      client: 'FoodExpress',
      duration: '4 months',
      results: '50,000+ downloads, 4.8-star rating',
      liveUrl: 'https://foodexpress.app',
      githubUrl: 'https://github.com/vaultcrest/foodexpress',
      icon: Smartphone
    },
    {
      id: 3,
      title: 'Cloud Migration Solution',
      category: 'cloud',
      description: 'Complete cloud migration for a financial services company.',
      image: '/portfolio/cloud-migration.jpg',
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins'],
      features: ['Infrastructure as Code', 'CI/CD Pipeline', 'Monitoring & Alerting', 'Disaster Recovery'],
      client: 'FinanceCorp',
      duration: '6 months',
      results: '70% cost reduction, 99.9% uptime',
      liveUrl: null,
      githubUrl: null,
      icon: Cloud
    },
    {
      id: 4,
      title: 'Healthcare Management System',
      category: 'web',
      description: 'Comprehensive healthcare management system for hospitals.',
      image: '/portfolio/healthcare.jpg',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'JWT'],
      features: ['Patient Records', 'Appointment Scheduling', 'Billing System', 'Staff Management'],
      client: 'MediCare Group',
      duration: '5 months',
      results: 'Streamlined operations, 30% efficiency improvement',
      liveUrl: 'https://medicare-system.com',
      githubUrl: 'https://github.com/vaultcrest/healthcare-system',
      icon: Code
    },
    {
      id: 5,
      title: 'Digital Transformation Strategy',
      category: 'consulting',
      description: 'End-to-end digital transformation for a manufacturing company.',
      image: '/portfolio/digital-transformation.jpg',
      technologies: ['Process Automation', 'Data Analytics', 'IoT Integration', 'Change Management'],
      features: ['Process Optimization', 'Data Visualization', 'IoT Monitoring', 'Training Programs'],
      client: 'ManufactureTech',
      duration: '8 months',
      results: '25% productivity increase, $2M cost savings',
      liveUrl: null,
      githubUrl: null,
      icon: TrendingUp
    },
    {
      id: 6,
      title: 'Cybersecurity Assessment',
      category: 'consulting',
      description: 'Comprehensive security assessment and implementation for a fintech startup.',
      image: '/portfolio/cybersecurity.jpg',
      technologies: ['Penetration Testing', 'Security Frameworks', 'Compliance Tools', 'Monitoring Systems'],
      features: ['Security Audit', 'Vulnerability Assessment', 'Compliance Implementation', 'Security Training'],
      client: 'FinTech Startup',
      duration: '2 months',
      results: 'Zero security incidents, SOC 2 compliance achieved',
      liveUrl: null,
      githubUrl: null,
      icon: Shield
    }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '25+', label: 'Happy Clients' },
    { number: '99%', label: 'Client Satisfaction' },
    { number: '4.9', label: 'Average Rating' }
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
                Our Work
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Our{' '}
                <span className="gradient-text">Portfolio</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Explore our latest projects and see how we've helped businesses 
                transform their digital presence and achieve their goals.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3D Portfolio Showcase Section */}
      <section className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">
              Our Projects
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Explore our diverse portfolio of successful projects across different 
              technologies and industries.
            </p>
          </motion.div>

                     <PerformanceOptimizer 
             className="h-[700px] w-full"
             fallback={
               <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-900 to-primary-800">
                 <div className="text-center">
                   <h3 className="text-2xl font-bold text-white mb-4">Our Projects</h3>
                   <p className="text-white/80">Interactive 3D experience not available on this device.</p>
                 </div>
               </div>
             }
           >
             <PortfolioScene3D />
           </PerformanceOptimizer>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section ref={projectsRef} className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={projectsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover our diverse portfolio of successful projects across different industries and technologies.
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              {filters.map((filter) => (
                <motion.button
                  key={filter.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                    activeFilter === filter.id
                      ? 'bg-accent-500 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {filter.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={projectsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-accent-100 to-accent-200 flex items-center justify-center">
                  <project.icon className="w-16 h-16 text-accent-600" />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                    <div className="flex space-x-2">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 bg-accent-100 rounded-lg flex items-center justify-center text-accent-600 hover:bg-accent-200 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </motion.a>
                      )}
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-600 mb-4">{project.description}</p>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-2 text-sm text-gray-600">
                    <div><span className="font-medium">Client:</span> {project.client}</div>
                    <div><span className="font-medium">Duration:</span> {project.duration}</div>
                    <div><span className="font-medium">Results:</span> {project.results}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600">Try selecting a different category to see more projects.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-600">
              Let's create something amazing together. Get in touch with us to discuss your project requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-accent-500 to-accent-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-lg transition-all duration-200"
              >
                Start Your Project
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg hover:border-accent-500 hover:text-accent-600 transition-all duration-200"
              >
                View More Work
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
