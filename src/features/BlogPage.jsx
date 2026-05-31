"use client"

import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, Search, Tag } from 'lucide-react';
import { useState } from 'react';

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Strategy', 'Non-Profit', 'Technology', 'Leadership', 'Market Insights'];

  const featuredPost = {
    title: 'The Future of Strategic Planning in Africa',
    excerpt: 'Exploring how African organizations can leverage strategic planning frameworks to navigate emerging market challenges and capitalize on growth opportunities in 2026 and beyond.',
    category: 'Strategy',
    date: 'May 20, 2026',
    author: 'Dr. Getachew Mekonen',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&auto=format',
    readTime: '8 min read'
  };

  const posts = [
    {
      title: 'Strategic Planning in Emerging Markets',
      excerpt: 'Key considerations for developing effective strategies in dynamic business environments.',
      category: 'Strategy',
      date: 'May 15, 2026',
      author: 'Zewditu Alemayehu',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format',
      readTime: '6 min read'
    },
    {
      title: 'NGO Sector Trends 2026',
      excerpt: 'Analysis of emerging trends shaping the future of non-profit organizations.',
      category: 'Non-Profit',
      date: 'May 10, 2026',
      author: 'Sara Johnson',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&auto=format',
      readTime: '7 min read'
    },
    {
      title: 'Digital Transformation Best Practices',
      excerpt: 'A comprehensive guide to successful digital transformation initiatives.',
      category: 'Technology',
      date: 'May 5, 2026',
      author: 'Michael Tadesse',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format',
      readTime: '10 min read'
    },
    {
      title: 'Leadership in Times of Change',
      excerpt: 'How effective leadership drives organizational transformation.',
      category: 'Leadership',
      date: 'April 28, 2026',
      author: 'Dr. Getachew Mekonen',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format',
      readTime: '5 min read'
    },
    {
      title: 'Market Entry Strategies for African Markets',
      excerpt: 'Proven approaches for successfully entering and scaling in African markets.',
      category: 'Market Insights',
      date: 'April 22, 2026',
      author: 'Zewditu Alemayehu',
      image: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&auto=format',
      readTime: '8 min read'
    },
    {
      title: 'Measuring Social Impact Effectively',
      excerpt: 'Best practices for NGOs to demonstrate program effectiveness.',
      category: 'Non-Profit',
      date: 'April 15, 2026',
      author: 'Sara Johnson',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format',
      readTime: '6 min read'
    },
    {
      title: 'Building Resilient Organizations',
      excerpt: 'Strategies for organizational resilience in uncertain times.',
      category: 'Strategy',
      date: 'April 8, 2026',
      author: 'Michael Tadesse',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&auto=format',
      readTime: '7 min read'
    },
    {
      title: 'The Role of Data in Decision Making',
      excerpt: 'How data-driven approaches enhance strategic decision making.',
      category: 'Strategy',
      date: 'April 1, 2026',
      author: 'Dr. Getachew Mekonen',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format',
      readTime: '9 min read'
    },
    {
      title: 'Sustainable Business Models',
      excerpt: 'Creating long-term value through sustainable practices.',
      category: 'Strategy',
      date: 'March 25, 2026',
      author: 'Zewditu Alemayehu',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format',
      readTime: '6 min read'
    },
  ];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
            <h1 className="text-5xl md:text-6xl font-bold !mb-6">Insights & Articles</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Expert perspectives on business strategy, organizational development, and industry trends
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="!py-16 bg-white">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 items-center bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="relative h-96 lg:h-full">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 left-6">
                <span className="inline-block !px-4 !py-2 bg-[#d4af37] text-white rounded-full text-sm font-semibold">
                  Featured
                </span>
              </div>
            </div>

            <div className="!p-8 lg:!p-12">
              <div className="inline-block !px-3 !py-1 bg-[#0f1729] text-[#d4af37] rounded-full text-sm !mb-4">
                {featuredPost.category}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f1729] !mb-4">
                {featuredPost.title}
              </h2>
              <p className="text-lg text-gray-700 !mb-6 leading-relaxed">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-600 !mb-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#d4af37]" />
                  <span>{featuredPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#d4af37]" />
                  <span>{featuredPost.date}</span>
                </div>
                <span>{featuredPost.readTime}</span>
              </div>
              <button className="inline-flex items-center gap-2 !px-6 !py-3 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all">
                Read Article
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="!py-8 bg-gray-50 border-y sticky top-20 z-40">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full !pl-12 !pr-4 !py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-[#d4af37]"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`!px-4 !py-2 rounded-full text-sm transition-all ${
                    selectedCategory === category
                      ? 'bg-[#d4af37] text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="!py-24 bg-gray-50">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col">
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block !px-3 !py-1 bg-[#d4af37] text-white text-xs rounded-full">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="!p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-[#0f1729] !mb-3 group-hover:text-[#d4af37] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 !mb-4 flex-grow">{post.excerpt}</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{post.readTime}</span>
                        <button className="inline-flex items-center gap-2 text-[#d4af37] text-sm group-hover:gap-3 transition-all">
                          Read more
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center !py-16">
              <p className="text-gray-500 text-lg">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="!py-24 bg-gradient-to-br from-[#0f1729] to-[#1a1f36]">
        <div className="container !mx-auto !px-4 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl !mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white !mb-6">
              Stay Informed
            </h2>
            <p className="text-xl text-gray-300 !mb-10 leading-relaxed">
              Subscribe to our newsletter for the latest insights, industry trends, and expert perspectives
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl !mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 !px-6 !py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
              />
              <button
                type="submit"
                className="!px-8 !py-4 bg-[#d4af37] text-white rounded-lg hover:bg-[#b8941f] transition-all shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-400 !mt-4">
              No spam. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
