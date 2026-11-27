"use client"
import { motion } from 'motion/react';
import { ArrowRight, Target, TrendingUp, Users, Award, BarChart3, Shield, ChevronDown, CheckCircle2, Quote, Calendar } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import RotatingCarousel from '../components/RotatingCarousel';
import { localMedia } from '../lib/localMedia';
const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=1050&fit=crop&auto=format&q=70",
    title: "Business Consulting",
    description:
      "Helping organizations achieve sustainable growth.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=800&h=1050&fit=crop&auto=format&q=70",
    title: "Research & Analytics",
    description:
      "Data-driven insights for smarter decisions.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=1050&fit=crop&auto=format&q=70",
    title: "Strategic Planning",
    description:
      "Transforming vision into measurable outcomes.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=1050&fit=crop&auto=format&q=70",
    title: "NGO Capacity Building",
    description:
      "Empowering organizations through expert guidance.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=1050&fit=crop&auto=format&q=70",
    title: "Project Management",
    description:
      "Delivering successful projects on time and budget.",
  },
];

export function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const trustedSectionRef = useRef(null);

  const scrollToTrustedSection = () => {
    trustedSectionRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const services = [
    {
      icon: Target,
      title: 'Strategic Planning',
      description: 'Comprehensive strategic frameworks that align with your organizational vision and drive sustainable growth in Ethiopia.',
    },
    {
      icon: TrendingUp,
      title: 'Business Growth Strategy',
      description: 'Data-driven growth strategies that identify opportunities and accelerate market expansion in local markets.',
    },
    {
      icon: Users,
      title: 'Organizational Design',
      description: 'Optimize your organizational structure for enhanced efficiency and seamless collaboration.',
    },
    {
      icon: BarChart3,
      title: 'Feasibility Study',
      description: 'Rigorous analysis and market research to validate your business concepts and investments in the Ethiopian market.',
    },
    {
      icon: Shield,
      title: 'Business Plan Development',
      description: 'Investor-ready business plans with financial modeling and comprehensive market analysis for local investors.',
    },
    {
      icon: Award,
      title: 'NGO Project Evaluation',
      description: 'Impact assessment and project evaluation for non-profit organizations and development programs across Ethiopia.',
    },
  ];

  const stats = [
    { value: '500+', label: 'Projects Completed' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '15+', label: 'Years Experience' },
    { value: '50+', label: 'Expert Consultants' },
  ];

  const partners = [
    'Commercial Bank of Ethiopia', 'Ethiopian Airlines', 'Ethio telecom', 'Addis Ababa University',
    'Ethiopian Investment Commission', 'Ministry of Innovation and Technology'
  ];

  const caseStudies = [
    {
      title: 'Digital Transformation for Commercial Bank of Ethiopia',
      industry: 'Banking & Finance',
      result: '40% efficiency increase',
      image: localMedia.caseBanking,
    },
    {
      title: 'Market Expansion Strategy for a Local Manufacturer',
      industry: 'Manufacturing',
      result: '15% revenue growth',
      image: "	https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format",
    },
    {
      title: 'NGO Impact Assessment in Oromia',
      industry: 'Non-Profit',
      result: '85% program effectiveness',
      image: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&auto=format",
    },
  ];

  const processSteps = [
    { number: 1, title: 'Discovery', description: 'Understanding your local challenges and objectives' },
    { number: 2, title: 'Research', description: 'In-depth analysis and market insights' },
    { number: 3, title: 'Strategy', description: 'Developing tailored solutions' },
    { number: 4, title: 'Implementation', description: 'Executing with precision and agility' },
    { number: 5, title: 'Evaluation', description: 'Measuring impact and optimizing results' },
  ];

  const testimonials = [
    {
      quote: 'GMZ Consulting transformed our organization with practical strategy and a deep understanding of the Ethiopian market.',
      author: 'Dr. Tsedey Gebremariam',
      position: 'Executive Director, Hope Foundation Ethiopia',
      rating: 5,
    },
    {
      quote: 'The feasibility study conducted by GMZ was thorough and instrumental in securing our investment. Highly professional team.',
      author: 'Mekonnen Wondimu',
      position: 'CEO, Bole Tech Ventures',
      rating: 5,
    },
    {
      quote: 'Their business plan development service exceeded expectations. We successfully raised capital for our expansion in Addis Ababa.',
      author: 'Almaz Fikru',
      position: 'Founder, Green Energy Solutions Ethiopia',
      rating: 5,
    },
  ];

  const blogPosts = [
    {
      title: 'Strategic Planning for Ethiopian Enterprises',
      category: 'Strategy',
      date: 'May 15, 2026',
      image: localMedia.blogStrategy,
      excerpt: "Key considerations for developing effective strategies in Ethiopia's dynamic business environment.",
    },
    {
      title: 'NGO Sector Trends in Ethiopia',
      category: 'Non-Profit',
      date: 'May 10, 2026',
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&auto=format",
      excerpt: 'Analysis of emerging trends shaping the future of Ethiopian non-profit organizations.',
    },
    {
      title: 'Digital Transformation Best Practices',
      category: 'Technology',
      date: 'May 5, 2026',
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format",
      excerpt: 'A practical guide to successful digital transformation initiatives for local teams.',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const titleWords = [
  "Transform",
  "Your",
  "Business",
  "Vision",
  "Into",
  "Reality",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#0f1729] via-[#1a1f36] to-[#0f1729]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container !mx-auto !px-4 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
     <motion.h1
  variants={containerVariants}
  initial="hidden"
  animate="visible"
  className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white !mb-6 leading-tight"
>
  <div className="flex flex-wrap gap-x-4">
    {titleWords.slice(0, 2).map((word) => (
      <motion.span
        key={word}
        variants={wordVariants}
        className="inline-block"
      >
        {word}
      </motion.span>
    ))}
  </div>

  <div className="overflow-hidden">
  <motion.span
  variants={wordVariants}
  className="text-[#d4af37] block"
>
  Business Vision
</motion.span>
  </div>

  <div className="flex flex-wrap gap-x-4">
    {titleWords.slice(4).map((word) => (
      <motion.span
        key={word}
        variants={wordVariants}
        className="inline-block"
      >
        {word}
      </motion.span>
    ))}
  </div>
</motion.h1>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 !mb-8 !mr-2 leading-relaxed max-w-2xl">
                Strategic consulting excellence for Ethiopian NGOs, government organizations, and private enterprises.
                We deliver sustainable growth through data-driven insights and innovative solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
                >
                  Book Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
                 
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 !px-8 !py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all border border-white/20"
                >
                  Explore Services
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 !mt-12">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 * index, duration: 0.6 }}
                  >
                    <div className="text-3xl font-bold text-[#d4af37]"><AnimatedCounter value={stat.value} /></div>
                    <div className="text-sm text-gray-400 !mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

       <motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="flex justify-center items-center !mt-10 lg:!mt-0"
>
  <RotatingCarousel slides={heroSlides} />
</motion.div>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTrustedSection}
          aria-label="Scroll to next section"
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ChevronDown className="w-8 h-8 text-white/50" />
        </button>
      </section>

      {/* Trusted Partners */}
      <section ref={trustedSectionRef} className="!py-16 bg-white border-b">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <h3 className="text-center text-sm uppercase tracking-wider text-gray-500 !mb-8">
            Trusted by Leading Ethiopian Organizations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-center">
                <div className="text-center text-gray-400 font-medium hover:text-[#d4af37] transition-colors">
                  {partner}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16 !mx-auto "
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto !pb-4">
              Comprehensive consulting solutions designed to drive organizational excellence and sustainable growth in Ethiopia
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="h-full !p-8 bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-[#d4af37] hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-xl flex items-center justify-center !mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="w-8 h-8 text-[#d4af37]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0f1729] !mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-[#d4af37] !mt-4 group-hover:gap-3 transition-all"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="!py-12 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-6">
                Why Choose GMZ Consulting
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-600 !mb-8">
                We combine deep industry expertise with innovative methodologies to deliver exceptional results for our clients.
              </p>
              <div className="space-y-6">
                {[
                  { title: '15+ Years Experience', desc: 'Proven track record across diverse industries and sectors' },
                  { title: 'Data-Driven Approach', desc: 'Evidence-based strategies backed by rigorous analysis' },
                  { title: 'Expert Consultants', desc: 'Team of seasoned professionals with local expertise' },
                  { title: 'Sustainable Growth Focus', desc: 'Long-term value creation and organizational resilience' },
                  { title: 'NGO & Government Expertise', desc: 'Specialized knowledge in public and non-profit sectors' },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#d4af37] flex-shrink-0 !mt-1" />
                    <div>
                      <h4 className="font-semibold text-[#0f1729] !mb-1">{item.title}</h4>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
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
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&auto=format&fit=crop&q=80"
                alt="Ethiopian team collaboration"
                loading="lazy"
                decoding="async"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="!py-10 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Success Stories
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl !mx-auto">
              Real results for real organizations. Explore our portfolio of transformative projects.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer !p-4 !my-4"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <img
                    src={study.image}
                    alt={study.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1729] via-[#0f1729]/50 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 !p-6 text-white">
                    <div className="inline-block !px-3 !py-1 bg-[#d4af37] rounded-full text-xs !mb-3">
                      {study.industry}
                    </div>
                    <h3 className="text-xl font-bold !mb-2">{study.title}</h3>
                    <p className="text-[#d4af37] font-semibold">{study.result}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center !mt-8">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-lg hover:shadow-xl"
            >
              View All Case Studies
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="!py-24 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              A proven methodology that delivers consistent, measurable results
            </p>
          </motion.div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#0f1729] via-[#d4af37] to-[#0f1729] -translate-y-1/2"></div>

            <div className="grid md:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative w-20 h-20 bg-gradient-to-br from-[#0f1729] to-[#1a1f36] rounded-full flex items-center justify-center !mb-4 shadow-xl">
                      <span className="text-3xl font-bold text-[#d4af37]">{step.number}</span>
                      <div className="absolute -inset-2 border-2 border-[#d4af37]/30 rounded-full"></div>
                    </div>
                    <h3 className="text-xl font-bold text-[#0f1729] !mb-2">{step.title}</h3>
                    <p className="text-gray-600 text-sm">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="!py-24 bg-gradient-to-br from-[#0f1729] to-[#1a1f36]">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white !mb-4">
              Client Testimonials
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl !mx-auto">
              Hear from organizations we've helped transform
            </p>
          </motion.div>

          <div className="max-w-4xl !mx-auto">
            <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl !p-12 border border-white/20">
              <Quote className="w-16 h-16 text-[#d4af37] !mb-6" />
              <p className="text-2xl text-white !mb-8 leading-relaxed">
                {testimonials[activeTestimonial].quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#d4af37] rounded-full flex items-center justify-center text-[#0f1729] font-bold text-xl">
                  {testimonials[activeTestimonial].author.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-lg">
                    {testimonials[activeTestimonial].author}
                  </div>
                  <div className="text-gray-300 text-sm">
                    {testimonials[activeTestimonial].position}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 !mt-8 justify-center">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === activeTestimonial ? 'bg-[#d4af37] w-8' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center !mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f1729] !mb-4">
              Latest Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl !mx-auto">
              Expert perspectives on Ethiopian business strategy, organizational development, and market trends
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block !px-3 !py-1 bg-[#d4af37] text-white text-xs rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="!p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 !mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0f1729] !mb-3 group-hover:text-[#d4af37] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 !mb-4">{post.excerpt}</p>
                    <Link
                      href="/blog"
                      className="inline-flex items-center gap-2 text-[#d4af37] group-hover:gap-3 transition-all"
                    >
                      Read more
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center !mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-lg hover:shadow-xl"
            >
              View All Articles
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="!py-24 bg-gradient-to-br from-[#0f1729] via-[#1a1f36] to-[#0f1729] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container !mx-auto !px-4 max-w-7xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl !mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white !mb-6">
              Ready to Transform Your Organization?
            </h2>
            <p className="text-xl text-gray-300 !mb-10 leading-relaxed">
              Let's discuss how our strategic consulting services can help you achieve your business objectives
              and drive sustainable growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 !px-8 !py-4 bg-[#d4af37] text-white rounded-xl hover:bg-[#b8941f] transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                Schedule a Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 !px-8 !py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl hover:bg-white/20 transition-all border border-white/20"
              >
                Explore Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
