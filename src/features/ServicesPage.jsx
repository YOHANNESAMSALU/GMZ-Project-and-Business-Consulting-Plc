"use client"
import { motion } from 'motion/react';
import { Target, TrendingUp, Users, BarChart3, Shield, Award, FileText, Building2, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { AnimatedHeroHeading } from '../components/AnimatedHeroHeading';

export function ServicesPage() {
  const [expandedFaq, setExpandedFaq] = useState(null);

  const services = [
    {
      icon: Target,
      title: 'Strategic Planning',
      description: 'Comprehensive strategic frameworks that align with your organizational vision.',
      details: 'Our strategic planning services help organizations define their vision, set achievable goals, and create actionable roadmaps. We conduct thorough market analysis, competitor assessment, and stakeholder engagement to develop strategies that drive sustainable growth.',
      process: [
        'Environmental scanning and SWOT analysis',
        'Stakeholder consultation and alignment',
        'Strategic objective definition',
        'Action plan development',
        'Implementation support and monitoring'
      ],
      benefits: [
        'Clear direction and purpose',
        'Improved decision-making',
        'Enhanced organizational alignment',
        'Measurable performance outcomes'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Business Growth Strategy',
      description: 'Data-driven growth strategies that identify opportunities and accelerate expansion.',
      details: 'We help businesses identify and capitalize on growth opportunities through comprehensive market analysis, competitive positioning, and scalable business models. Our approach combines quantitative research with strategic insights to drive sustainable expansion.',
      process: [
        'Market opportunity assessment',
        'Competitive landscape analysis',
        'Growth strategy formulation',
        'Financial modeling and projections',
        'Implementation roadmap'
      ],
      benefits: [
        'Accelerated revenue growth',
        'Market share expansion',
        'Improved profitability',
        'Sustainable competitive advantage'
      ]
    },
    {
      icon: Users,
      title: 'Organizational Design',
      description: 'Optimize your organizational structure for enhanced efficiency and collaboration.',
      details: 'Transform your organizational structure to improve efficiency, communication, and performance. We design organizational frameworks that support your strategic objectives while fostering innovation and employee engagement.',
      process: [
        'Current state assessment',
        'Organizational diagnosis',
        'Structure design and role definition',
        'Change management planning',
        'Implementation and transition support'
      ],
      benefits: [
        'Improved operational efficiency',
        'Enhanced collaboration',
        'Clear accountability',
        'Better talent utilization'
      ]
    },
    {
      icon: BarChart3,
      title: 'Feasibility Studies',
      description: 'Rigorous analysis and market research to validate your business concepts.',
      details: 'Our feasibility studies provide comprehensive analysis of project viability, market potential, and financial projections. We help investors and entrepreneurs make informed decisions through evidence-based research and risk assessment.',
      process: [
        'Market research and analysis',
        'Technical feasibility assessment',
        'Financial modeling and analysis',
        'Risk identification and mitigation',
        'Recommendations and action plan'
      ],
      benefits: [
        'Reduced investment risk',
        'Data-driven decision making',
        'Investor confidence',
        'Clear project roadmap'
      ]
    },
    {
      icon: FileText,
      title: 'Business Plan Development',
      description: 'Investor-ready business plans with financial modeling and market analysis.',
      details: 'We develop comprehensive business plans that articulate your vision, strategy, and financial projections. Our plans are tailored to meet investor requirements and serve as strategic roadmaps for business success.',
      process: [
        'Business concept refinement',
        'Market and competitive analysis',
        'Financial projections and modeling',
        'Strategy and implementation planning',
        'Investor presentation preparation'
      ],
      benefits: [
        'Successful funding outcomes',
        'Strategic clarity',
        'Operational guidance',
        'Stakeholder alignment'
      ]
    },
    {
      icon: Award,
      title: 'NGO Project Evaluation',
      description: 'Impact assessment and project evaluation for non-profit organizations.',
      details: 'Specialized evaluation services for NGOs and development programs. We assess project effectiveness, measure social impact, and provide recommendations for improvement based on international best practices.',
      process: [
        'Evaluation framework design',
        'Data collection and analysis',
        'Stakeholder engagement',
        'Impact measurement',
        'Reporting and recommendations'
      ],
      benefits: [
        'Demonstrated impact',
        'Improved program effectiveness',
        'Donor accountability',
        'Strategic learning'
      ]
    },
    {
      icon: Building2,
      title: 'Training & Capability Building',
      description: 'Customized training programs to strengthen organizational capabilities.',
      details: 'Develop your teams skills and capabilities through tailored training programs. We offer workshops, coaching, and capacity building initiatives in strategic management, project management, and organizational development.',
      process: [
        'Training needs assessment',
        'Curriculum design',
        'Interactive workshop delivery',
        'Practical application support',
        'Impact evaluation'
      ],
      benefits: [
        'Enhanced employee skills',
        'Improved performance',
        'Knowledge retention',
        'Organizational capacity'
      ]
    },
    {
      icon: Shield,
      title: 'Risk Management Consulting',
      description: 'Identify, assess, and mitigate organizational and operational risks.',
      details: 'Comprehensive risk management services to identify vulnerabilities, assess potential impacts, and develop mitigation strategies. We help organizations build resilience and protect value.',
      process: [
        'Risk identification and mapping',
        'Risk assessment and prioritization',
        'Mitigation strategy development',
        'Implementation support',
        'Monitoring and review'
      ],
      benefits: [
        'Reduced exposure to risks',
        'Improved decision making',
        'Business continuity',
        'Stakeholder confidence'
      ]
    }
  ];

  const faqs = [
    {
      question: 'How long does a typical consulting engagement last?',
      answer: 'Engagement duration varies based on project scope and complexity. Strategic planning projects typically run 2-3 months, while organizational design and feasibility studies may take 3-6 months. We tailor timelines to your specific needs and urgency.'
    },
    {
      question: 'Do you work with both private companies and NGOs?',
      answer: 'Yes, we serve a diverse range of clients including private businesses, NGOs, government institutions, and development organizations. Our team has specialized expertise across Ethiopia.'
    },
    {
      question: 'What is your approach to client confidentiality?',
      answer: 'We maintain strict confidentiality protocols and sign non-disclosure agreements with all clients. Your sensitive business information is protected through secure systems and professional ethical standards.'
    },
    {
      question: 'Can you provide references from past clients?',
      answer: 'Absolutely. We can provide case studies and client references upon request. Many of our clients have provided testimonials available on our website and are willing to speak about their experiences working with us.'
    },
    {
      question: 'How do you measure consulting success?',
      answer: 'We define clear success metrics at the start of each engagement, aligned with your strategic objectives. Success is measured through KPIs such as revenue growth, efficiency improvements, successful project implementation, and client satisfaction scores.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative !py-24 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] text-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl !mx-auto"
          >
            <AnimatedHeroHeading
              lines={['Our Services']}
              className="text-5xl md:text-6xl font-bold !mb-6 text-white"
              lineClassName="flex flex-wrap justify-center gap-x-4"
            />
            <p className="text-xl text-gray-300 leading-relaxed">
              Comprehensive consulting solutions designed to drive organizational excellence and sustainable growth across Ethiopia
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-20 h-20 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-2xl flex items-center justify-center !mb-6">
                    <service.icon className="w-10 h-10 text-[#d4af37]" />
                  </div>
                  <h2 className="text-3xl font-bold text-[#0f1729] !mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-700 !mb-6 leading-relaxed">{service.details}</p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-[#0f1729] !mb-3">Our Process</h3>
                      <ul className="space-y-2">
                        {service.process.map((step, i) => (
                          <li key={i} className="flex items-start gap-2 text-gray-700">
                            <CheckCircle2 className="w-5 h-5 text-[#d4af37] flex-shrink-0 !mt-0.5" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl !p-8 shadow-xl border border-gray-100">
                    <h3 className="text-xl font-bold text-[#0f1729] !mb-6">Key Benefits</h3>
                    <div className="space-y-4">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-[#d4af37] rounded-lg flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 className="w-5 h-5 text-white" />
                          </div>
                          <span className="text-gray-700 !mt-1">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 !mt-8 !px-6 !py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all"
                    >
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about our consulting services
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full !px-6 !py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-[#0f1729]">{faq.question}</span>
                  <span className="text-[#d4af37] text-2xl">{expandedFaq === index ? '−' : '+'}</span>
                </button>
                {expandedFaq === index && (
                  <div className="!px-6 !py-4 bg-gray-50 border-t">
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="!py-24 bg-gradient-to-br from-[#0f1729] to-[#1a1f36]">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl !mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white !mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-300 !mb-10 leading-relaxed">
              Let's discuss how our consulting services can help you achieve your strategic objectives
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
