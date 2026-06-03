"use client"

import { motion } from 'motion/react';
import { Building2, TrendingUp, Users, ArrowRight, Calendar } from 'lucide-react';
import { useState } from 'react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { localMedia } from '../lib/localMedia';
import { AnimatedHeroHeading } from '../components/AnimatedHeroHeading';

export function CaseStudiesPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Banking & Finance', 'Manufacturing', 'Non-Profit', 'Government', 'Technology'];

  const caseStudies = [
    {
      title: 'Digital Transformation for Commercial Bank of Ethiopia',
      category: 'Banking & Finance',
      client: 'Commercial Bank of Ethiopia',
      challenge: 'Legacy systems and manual processes were hindering operational efficiency and customer experience.',
      solution: 'Implemented comprehensive digital transformation strategy including process automation, customer portal development, and staff training programs.',
      results: [
        '40% increase in operational efficiency',
        '65% improvement in customer satisfaction',
        '$2.5M annual cost savings',
        'Reduced transaction processing time by 70%'
      ],
      image: localMedia.caseBanking,
      duration: '6 months',
      teamSize: '12 consultants'
    },
    {
      title: 'Market Expansion Strategy',
      category: 'Manufacturing',
      client: 'Local Manufacturing Cooperative',
      challenge: 'The company sought to expand into new markets but lacked clear strategy and market intelligence.',
      solution: 'Conducted comprehensive market analysis, developed entry strategies for three target markets, and created an implementation roadmap with risk mitigation plans.',
      results: [
        '5M Birr revenue growth in first year',
        'Successfully entered 3 new markets',
        '25% increase in market share',
        'Established 15 new distribution partnerships'
      ],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format",
      duration: '4 months',
      teamSize: '8 consultants'
    },
    {
      title: 'NGO Impact Assessment Program',
      category: 'Non-Profit',
      client: 'Ethiopian Development NGO',
      challenge: 'The organization needed to demonstrate program effectiveness and social impact to secure continued donor funding.',
      solution: 'Designed a comprehensive impact evaluation framework, collected and analyzed data from 500+ beneficiaries, and produced a detailed impact report with recommendations.',
      results: [
        '85% program effectiveness rating',
        'Secured $3M in new donor commitments',
        'Identified 15 process improvements',
        'Enhanced monitoring and evaluation systems'
      ],
      image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&auto=format",
      duration: '5 months',
      teamSize: '6 consultants'
    },
    {
      title: 'Government Ministry Restructuring',
      category: 'Government',
      client: 'Ministry of Trade and Regional Integration',
      challenge: 'Inefficient organizational structure leading to slow decision-making and poor inter-departmental coordination.',
      solution: 'Conducted organizational diagnosis, redesigned departmental structure, clarified roles and responsibilities, and supported change management process.',
      results: [
        '50% reduction in approval time',
        'Improved inter-departmental collaboration',
        'Enhanced service delivery',
        'Increased staff satisfaction by 35%'
      ],
      image: localMedia.caseGovernment,
      duration: '8 months',
      teamSize: '10 consultants'
    },
    {
      title: 'Tech Startup Business Plan',
      category: 'Technology',
      client: 'Addis FinTech Startup',
      challenge: 'Startup needed comprehensive business plan to secure Series A funding.',
      solution: 'Developed investor-ready business plan including market analysis, competitive positioning, financial projections, and go-to-market strategy.',
      results: [
        'Successfully raised $2M in Series A',
        'Attracted 3 strategic investors',
        'Clear 3-year growth roadmap',
        'Secured partnerships with 2 major banks'
      ],
      image:"https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&auto=format",
      duration: '3 months',
      teamSize: '5 consultants'
    },
    {
      title: 'Agricultural Cooperative Development',
      category: 'Non-Profit',
      client: 'Rural Development Foundation Ethiopia',
      challenge: 'Local farmers needed organizational structure and business strategy to improve market access and income.',
      solution: 'Facilitated cooperative formation, developed business model, provided training in governance and financial management, and established market linkages.',
      results: [
        '200+ farmers organized',
        '45% increase in farmer income',
        'Direct market access established',
        'Sustainable cooperative operations'
      ],
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format",
      duration: '12 months',
      teamSize: '7 consultants'
    },
  ];

  const filteredStudies = filter === 'All'
    ? caseStudies
    : caseStudies.filter(study => study.category === filter);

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
              lines={['Case Studies']}
              className="text-5xl md:text-6xl font-bold !mb-6 text-white"
              lineClassName="flex flex-wrap justify-center gap-x-4"
            />
            <p className="text-xl text-gray-300 leading-relaxed">
              Real results for real organizations. Explore our portfolio of transformative projects across Ethiopian sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="!py-8 bg-white border-b sticky top-20 z-40">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`!px-6 !py-2 rounded-full transition-all ${
                  filter === category
                    ? 'bg-[#d4af37] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid gap-12">
            {filteredStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all"
              >
                <div className="grid lg:grid-cols-5 gap-0">
                  <div className="lg:col-span-2 relative h-64 lg:h-auto">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0f1729]/60 to-transparent"></div>
                    <div className="absolute top-6 left-6">
                      <span className="inline-block !px-4 !py-2 bg-[#d4af37] text-white rounded-full text-sm font-semibold">
                        {study.category}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-3 !p-8 lg:!p-12">
                    <h2 className="text-3xl font-bold text-[#0f1729] !mb-4">{study.title}</h2>
                    <div className="text-[#d4af37] font-semibold !mb-6">{study.client}</div>

                    <div className="space-y-6 !mb-8">
                      <div>
                        <h3 className="font-semibold text-[#0f1729] !mb-2">Challenge</h3>
                        <p className="text-gray-700">{study.challenge}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#0f1729] !mb-2">Solution</h3>
                        <p className="text-gray-700">{study.solution}</p>
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#0f1729] !mb-3">Results</h3>
                        <div className="grid md:grid-cols-2 gap-3">
                          {study.results.map((result, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <TrendingUp className="w-5 h-5 text-[#d4af37] flex-shrink-0 !mt-0.5" />
                              <span className="text-gray-700">{result}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-[#d4af37]" />
                        <span>{study.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#d4af37]" />
                        <span>{study.teamSize}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Our Impact in Numbers
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Projects Completed', icon: Building2 },
              { value: '300+', label: 'Organizations Served', icon: Users },
              { value: '98%', label: 'Client Satisfaction', icon: TrendingUp },
              { value: '$50M+', label: 'Value Created', icon: TrendingUp },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center !p-8 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-2xl text-white"
              >
                <stat.icon className="w-12 h-12 !mx-auto !mb-4 text-[#d4af37]" />
                <div className="text-4xl font-bold !mb-2"><AnimatedCounter value={stat.value} /></div>
                <div className="text-gray-300">{stat.label}</div>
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
              Ready to Write Your Success Story?
            </h2>
            <p className="text-xl text-gray-300 !mb-10 leading-relaxed">
              Let's discuss how we can help you achieve similar transformative results
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
