"use client"
import { motion } from 'motion/react';
import { Briefcase, MapPin, Clock, ArrowRight, Heart, Users, TrendingUp, Award, GraduationCap, Globe } from 'lucide-react';
import { localMedia } from '../lib/localMedia';
import { AnimatedHeroHeading } from '../components/AnimatedHeroHeading';

export function CareersPage() {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Clear advancement paths with mentorship and professional development programs',
    },
    {
      icon: Heart,
      title: 'Work-Life Balance',
      description: 'Flexible working arrangements and generous leave policies',
    },
    {
      icon: GraduationCap,
      title: 'Learning & Development',
      description: 'Continuous training, certifications, and conference attendance',
    },
    {
      icon: Users,
      title: 'Collaborative Culture',
      description: 'Work with talented professionals in a supportive team environment',
    },
    {
      icon: Award,
      title: 'Competitive Compensation',
      description: 'Market-leading salaries with performance bonuses and benefits',
    },
    {
      icon: Globe,
      title: 'Global Exposure',
      description: 'Opportunities to work on impactful projects across Ethiopia and the region',
    },
  ];

  const positions = [
    {
      title: 'Senior Strategy Consultant',
      department: 'Strategy & Planning',
      location: 'Addis Ababa, Ethiopia',
      type: 'Full-time',
      experience: '5-7 years',
      description: 'Lead strategic planning engagements for major clients across sectors including government, NGO, and private enterprise.',
      requirements: [
        'Masters degree in Business, Economics, or related field',
        '5+ years consulting experience',
        'Proven track record in strategy development',
        'Strong analytical and communication skills',
        'Experience with Ethiopian markets preferred'
      ]
    },
    {
      title: 'Business Analyst',
      department: 'Research & Analytics',
      location: 'Addis Ababa, Ethiopia',
      type: 'Full-time',
      experience: '2-4 years',
      description: 'Conduct market research, feasibility studies, and data analysis to support consulting engagements.',
      requirements: [
        'Bachelors degree in Business, Statistics, or Economics',
        '2+ years experience in business analysis',
        'Proficiency in data analysis tools (Excel, SPSS, etc.)',
        'Strong quantitative and qualitative research skills',
        'Excellent report writing abilities'
      ]
    },
    {
      title: 'NGO Sector Specialist',
      department: 'Development Services',
      location: 'Addis Ababa, Ethiopia',
      type: 'Full-time',
      experience: '4-6 years',
      description: 'Provide specialized consulting services to non-profit organizations including program evaluation and capacity building.',
      requirements: [
        'Masters degree in Development Studies or related field',
        '4+ years working with NGOs or development organizations',
        'Experience in program evaluation and M&E',
        'Understanding of donor requirements and compliance',
        'Multilingual abilities preferred'
      ]
    },
    {
      title: 'Project Manager',
      department: 'Operations',
      location: 'Addis Ababa, Ethiopia',
      type: 'Full-time',
      experience: '3-5 years',
      description: 'Manage multiple consulting engagements, ensuring timely delivery and client satisfaction.',
      requirements: [
        'Bachelors degree in Business or related field',
        'PMP or equivalent certification',
        '3+ years project management experience',
        'Excellent organizational and communication skills',
        'Experience managing consulting projects'
      ]
    },
    {
      title: 'Research Intern',
      department: 'Research & Analytics',
      location: 'Addis Ababa, Ethiopia',
      type: 'Internship',
      experience: 'Entry Level',
      description: 'Support research activities, data collection, and analysis for various consulting projects.',
      requirements: [
        'Currently pursuing or recently completed degree in relevant field',
        'Strong analytical and research skills',
        'Proficiency in MS Office suite',
        'Excellent written and verbal communication',
        'Eager to learn and develop consulting skills'
      ]
    },
  ];

  const values = [
    {
      title: 'Excellence',
      description: 'We pursue the highest standards in everything we do',
    },
    {
      title: 'Integrity',
      description: 'We operate with transparency and ethical conduct',
    },
    {
      title: 'Collaboration',
      description: 'We believe in the power of teamwork and partnership',
    },
    {
      title: 'Innovation',
      description: 'We embrace creative solutions and continuous improvement',
    },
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
              lines={['Join Our Team']}
              className="text-5xl md:text-6xl font-bold !mb-6 text-white"
              lineClassName="flex flex-wrap justify-center gap-x-4"
            />
            <p className="text-xl text-gray-300 leading-relaxed">
              Build your career with one of Ethiopia's leading strategic consulting firms. Make an impact while developing your expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-[#0f1729] !mb-6">Our Culture</h2>
              <p className="text-lg text-gray-700 !mb-6 leading-relaxed">
                At GMZ Consulting, we foster a culture of excellence, collaboration, and continuous learning. Our team members work on challenging projects that create real impact for organizations across Ethiopia.
              </p>
              <p className="text-lg text-gray-700 !mb-8 leading-relaxed">
                We believe in investing in our people through professional development, mentorship, and opportunities for growth. Join us to work alongside talented professionals who are passionate about driving organizational transformation.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="border-l-4 border-[#d4af37] !pl-4">
                    <h3 className="font-bold text-[#0f1729] !mb-2">{value.title}</h3>
                    <p className="text-sm text-gray-600">{value.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src={localMedia.cultureScene}
                alt="Ethiopian team collaboration"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Why Join GMZ
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              We offer more than just a job – we offer a career with purpose and growth
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white !p-8 rounded-2xl shadow-md hover:shadow-xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-xl flex items-center justify-center !mb-6">
                  <benefit.icon className="w-8 h-8 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-bold text-[#0f1729] !mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Open Positions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              Explore opportunities to join our team in Addis Ababa
            </p>
          </motion.div>

          <div className="space-y-6">
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="!p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 !mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-[#0f1729] !mb-3">{position.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-[#d4af37]" />
                          <span>{position.department}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#d4af37]" />
                          <span>{position.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#d4af37]" />
                          <span>{position.type}</span>
                        </div>
                        <div className="inline-block !px-3 !py-1 bg-[#d4af37] text-white rounded-full text-xs">
                          {position.experience}
                        </div>
                      </div>
                    </div>
                    <button className="inline-flex items-center gap-2 !px-6 !py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all whitespace-nowrap">
                      Apply Now
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-gray-700 !mb-6">{position.description}</p>

                  <div>
                    <h4 className="font-semibold text-[#0f1729] !mb-3">Requirements</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-700">
                          <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full !mt-2 flex-shrink-0"></div>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="!py-24 bg-gradient-to-br from-[#0f1729] to-[#1a1f36]">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl !mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white !mb-6">
              Don't See the Right Position?
            </h2>
            <p className="text-xl text-gray-300 !mb-10 leading-relaxed">
              We're always looking for talented professionals. Send us your CV and we'll keep you in mind for future opportunities.
            </p>
            <button className="inline-flex items-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Submit Your CV
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
