import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { products, categories } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'motion/react';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam);
  const [sortBy, setSortBy] = useState<string>('featured');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (searchParam) {
      const query = searchParam.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // featured (default order)
        break;
    }

    return result;
  }, [selectedCategory, searchParam, sortBy]);

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    if (category) {
      searchParams.set('category', category);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl font-serif font-bold text-stone-900 mb-4">
            {searchParam ? `Search Results for "${searchParam}"` : 'Shop Our Collection'}
          </h1>
          <p className="text-stone-600 max-w-2xl">
            Discover our full range of authentic Ayurvedic formulations, carefully crafted to bring balance and wellness to your life.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 sticky top-28">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-stone-100">
                <Filter className="h-5 w-5 text-emerald-700" />
                <h2 className="font-semibold text-stone-900">Filters</h2>
              </div>
              
              <div className="mb-8">
                <h3 className="font-medium text-stone-900 mb-4">Categories</h3>
                <ul className="space-y-3">
                  <li>
                    <button
                      onClick={() => handleCategoryChange(null)}
                      className={`text-sm w-full text-left transition-colors ${
                        selectedCategory === null ? 'text-emerald-700 font-medium' : 'text-stone-600 hover:text-emerald-700'
                      }`}
                    >
                      All Products
                    </button>
                  </li>
                  {categories.map(category => (
                    <li key={category}>
                      <button
                        onClick={() => handleCategoryChange(category)}
                        className={`text-sm w-full text-left transition-colors ${
                          selectedCategory === category ? 'text-emerald-700 font-medium' : 'text-stone-600 hover:text-emerald-700'
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-stone-100 mb-8 gap-4">
              <p className="text-sm text-stone-600">
                Showing <span className="font-medium text-stone-900">{filteredProducts.length}</span> products
              </p>
              
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm text-stone-600">Sort by:</label>
                <div className="relative">
                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block w-full pl-3 pr-8 py-2 cursor-pointer"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                  <ChevronDown className="absolute right-2.5 top-2.5 h-4 w-4 text-stone-500 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-stone-100">
                <h3 className="text-xl font-medium text-stone-900 mb-2">No products found</h3>
                <p className="text-stone-500 mb-6">Try adjusting your filters or search query.</p>
                <button
                  onClick={() => {
                    handleCategoryChange(null);
                    searchParams.delete('search');
                    setSearchParams(searchParams);
                  }}
                  className="px-6 py-2 bg-emerald-700 text-white rounded-full hover:bg-emerald-800 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
