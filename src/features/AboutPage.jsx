"use client"
import { motion } from 'motion/react';
import { Target, Users, Award, TrendingUp, Globe, Heart, Briefcase, GraduationCap } from 'lucide-react';
import {AnimatedCounter} from '../components/AnimatedCounter';
import { localMedia } from '../lib/localMedia';
import { AnimatedHeroHeading } from '../components/AnimatedHeroHeading';

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Excellence',
      description: 'Unwavering commitment to delivering exceptional quality in everything we do.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Building strong partnerships through transparent communication and teamwork.',
    },
    {
      icon: Award,
      title: 'Integrity',
      description: 'Operating with the highest ethical standards and professional conduct.',
    },
    {
      icon: TrendingUp,
      title: 'Innovation',
      description: 'Embracing creative solutions and cutting-edge methodologies.',
    },
  ];

  const team = [
    {
      name: ' Moges Alemu Mengist',
      position: 'Founder & CEO',
      image: localMedia.teamExecutive,
      bio: 'PhD in Business Strategy with 20+ years of consulting experience',
    },
    {
      name: 'Zewditu Alemayehu',
      position: 'Chief Strategy Officer',
      image: localMedia.teamStrategy,
      bio: 'Former development advisor specializing in organizational strategy and planning',
    },
    {
      name: 'Michael Tadesse',
      position: 'Director of Operations',
      image: localMedia.teamOperations,
      bio: 'MBA with expertise in project management and business transformation',
    },
    {
      name: 'Yordanos Bekele',
      position: 'Head of NGO Services',
      image: localMedia.headOfNgo,
      bio: '15+ years leading development programs and NGO evaluations in Ethiopia',
    },
  ];

  const timeline = [
    { year: '2010', event: 'GMZ Consulting founded in Addis Ababa' },
    { year: '2013', event: 'Expanded to public-sector advisory services' },
    { year: '2016', event: 'Reached 200+ successful projects milestone' },
    { year: '2019', event: 'Built partnerships with regional Ethiopian institutions' },
    { year: '2022', event: 'Launched specialized NGO evaluation division' },
    { year: '2026', event: '500+ projects completed, serving 300+ organizations' },
  ];

  const achievements = [
    { icon: Briefcase, value: '500+', label: 'Projects Completed' },
    { icon: Users, value: '300+', label: 'Satisfied Clients' },
    { icon: Globe, value: '15+', label: 'Countries Served' },
    { icon: Award, value: '50+', label: 'Industry Awards' },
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
              lines={['About GMZ Consulting']}
              className="text-5xl md:text-6xl font-bold !mb-6 text-white"
              lineClassName="flex flex-wrap justify-center gap-x-4"
            />
            <p className="text-xl text-gray-300 leading-relaxed">
              For over 15 years, we've been partnering with Ethiopian organizations to unlock their full potential through strategic excellence and practical solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-[#0f1729] !mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 !mb-6 leading-relaxed">
               <abbr title="Great Mission Zealous Execution">GMZ</abbr> (Great Mission Zealous Execution) was founded in 2010 with a vision to transform how Ethiopian organizations approach strategic challenges. What started as a small team of passionate consultants has grown into one of the country's trusted consulting firms.
              </p>
              <p className="text-lg text-gray-700 !mb-6 leading-relaxed">
                We specialize in serving NGOs, government institutions, and private enterprises, delivering data-driven strategies that create lasting impact. Our multidisciplinary team combines deep industry knowledge with innovative methodologies to help clients navigate Ethiopia's business environment.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Today, we're proud to have supported over 300 organizations across Ethiopia and the wider region, contributing to sustainable development and economic growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="!p-8 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-2xl text-white text-center"
                >
                  <achievement.icon className="w-12 h-12 !mx-auto !mb-4 text-[#d4af37]" />
                  <div className="text-3xl font-bold !mb-2">
                   <AnimatedCounter value={achievement.value}/></div>
                  <div className="text-sm text-gray-300">{achievement.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="!p-10 bg-white rounded-3xl shadow-xl"
            >
              <Target className="w-16 h-16 text-[#d4af37] !mb-6" />
              <h2 className="text-3xl font-bold text-[#0f1729] !mb-4">Our Mission</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To empower Ethiopian organizations with strategic insights and innovative solutions that drive sustainable growth, operational excellence, and positive social impact.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="!p-10 bg-white rounded-3xl shadow-xl"
            >
              <Globe className="w-16 h-16 text-[#d4af37] !mb-6" />
              <h2 className="text-3xl font-bold text-[#0f1729] !mb-4">Our Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be the leading strategic consulting partner in Ethiopia, recognized for transforming organizations and creating lasting value through excellence, innovation, and unwavering commitment to our clients' success.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              The principles that guide our work and define our culture
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-2xl flex items-center justify-center !mx-auto !mb-6">
                  <value.icon className="w-10 h-10 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-bold text-[#0f1729] !mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              Meet the Ethiopian experts driving our mission forward
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1729] via-transparent to-transparent"></div>
                </div>
                <div className="!p-6">
                  <h3 className="text-xl font-bold text-[#0f1729] !mb-1">{member.name}</h3>
                  <div className="text-[#d4af37] font-semibold !mb-3">{member.position}</div>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              Milestones that have shaped our growth and impact
            </p>
          </motion.div>

          <div className="max-w-4xl !mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative !pl-8 !pb-12 border-l-2 border-[#d4af37] last:!pb-0"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 bg-[#d4af37] rounded-full border-4 border-white"></div>
                <div className="text-[#d4af37] font-bold text-xl !mb-2">{item.year}</div>
                <div className="text-lg text-gray-700">{item.event}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
