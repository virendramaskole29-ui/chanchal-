import React from 'react';
import { Leaf, Heart, ShieldCheck, Sun } from 'lucide-react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-emerald-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img
            src="https://picsum.photos/seed/ayurvedaabout/1920/1080"
            alt="Ayurvedic herbs"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-900/60 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Leaf className="h-12 w-12 text-emerald-400 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
              Our Journey to Pure Wellness
            </h1>
            <p className="text-xl text-emerald-100/90 leading-relaxed">
              Rooted in the 5,000-year-old wisdom of Ayurveda, Chanchal was born from a simple belief: nature holds the key to true beauty and holistic health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-[4/5] rounded-3xl overflow-hidden shadow-xl"
            >
              <img
                src="https://picsum.photos/seed/founder/800/1000"
                alt="Ayurvedic preparation"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-6">
                The Chanchal Philosophy
              </h2>
              <div className="space-y-6 text-lg text-stone-600 leading-relaxed">
                <p>
                  "Chanchal" translates to active, lively, and dynamic. We believe that true wellness is not static; it's a vibrant, ever-flowing energy that connects our mind, body, and spirit to the natural world.
                </p>
                <p>
                  Our formulations are not just products; they are sacred rituals. We source our herbs directly from organic farmers across the Indian subcontinent, ensuring that every leaf, root, and flower is harvested at its peak potency according to Ayurvedic principles.
                </p>
                <p>
                  We blend ancient texts with modern science to create remedies that are pure, effective, and deeply nourishing. No synthetic fragrances, no harmful chemicals—just the unadulterated power of nature.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">Our Core Values</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">The principles that guide every formulation we create.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Leaf, title: "Purity First", desc: "We use only 100% natural, ethically sourced ingredients. If it's not found in nature, it's not in our products." },
              { icon: ShieldCheck, title: "Authentic Ayurveda", desc: "Our recipes are derived from ancient Ayurvedic texts like the Charaka Samhita, preserving traditional methods." },
              { icon: Heart, title: "Conscious Care", desc: "We care for the earth as much as we care for you. Our packaging is sustainable and our processes are cruelty-free." }
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-stone-100 text-center"
              >
                <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-serif font-bold text-stone-900 mb-4">{value.title}</h3>
                <p className="text-stone-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
