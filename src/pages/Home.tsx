import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Leaf, Heart, Truck, Star } from 'lucide-react';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-stone-100 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/ayurvedahero/1920/1080"
            alt="Ayurvedic herbs and oils"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-100/90 to-stone-100/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold tracking-wider mb-6">
              100% NATURAL & ORGANIC
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 leading-tight mb-6">
              Pure Ayurveda,<br />
              <span className="text-emerald-700">Pure Life.</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-700 mb-8 leading-relaxed">
              Discover the ancient wisdom of holistic healing. Our authentically crafted herbal remedies restore balance to your mind, body, and spirit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-full transition-colors shadow-lg hover:shadow-xl"
              >
                Shop Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-emerald-800 bg-white hover:bg-stone-50 border border-emerald-200 rounded-full transition-colors"
              >
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features/Trust Elements */}
      <section className="py-12 bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: '100% Natural', desc: 'Pure ingredients' },
              { icon: ShieldCheck, title: 'Certified', desc: 'GMP & ISO certified' },
              { icon: Heart, title: 'Cruelty Free', desc: 'Not tested on animals' },
              { icon: Truck, title: 'Free Shipping', desc: 'On orders over ₹500' },
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-3">
                <div className="p-3 bg-emerald-50 rounded-full text-emerald-600">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900">{feature.title}</h3>
                  <p className="text-sm text-stone-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">Shop by Category</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">Explore our range of specialized Ayurvedic formulations designed for your specific wellness needs.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category, idx) => (
              <Link
                key={category}
                to={`/shop?category=${category}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm hover:shadow-md transition-all"
              >
                <img
                  src={`https://picsum.photos/seed/${category.toLowerCase()}/400/500`}
                  alt={category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-6 text-center">
                  <h3 className="text-xl font-semibold text-white mb-2">{category}</h3>
                  <span className="inline-block text-sm text-emerald-200 group-hover:text-white transition-colors">
                    Explore &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">Bestsellers</h2>
              <p className="text-stone-600">Our most loved Ayurvedic formulations.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-emerald-700 font-medium hover:text-emerald-800 transition-colors">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center text-emerald-700 font-medium hover:text-emerald-800 transition-colors">
              View All Products <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-emerald-900 text-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">What Our Customers Say</h2>
            <p className="text-emerald-200/80 max-w-2xl mx-auto">Real experiences from our community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Priya S.", text: "The Kumkumadi oil has completely transformed my skin. It glows naturally now without any makeup!", rating: 5 },
              { name: "Rahul M.", text: "I've struggled with stress for years. The Ashwagandha capsules have helped me find my calm and sleep better.", rating: 5 },
              { name: "Anita K.", text: "Authentic products that actually work. The Bhringraj oil reduced my hair fall within a month of use.", rating: 4 }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-emerald-800/50 p-8 rounded-2xl border border-emerald-700/50">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-emerald-100 mb-6 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-white">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
