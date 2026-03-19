import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, Check, ShieldCheck, Leaf, Truck } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">Product not found</h2>
        <p className="text-stone-600 mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/shop" className="px-6 py-3 bg-emerald-700 text-white rounded-full hover:bg-emerald-800 transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8">
          <button onClick={() => navigate(-1)} className="flex items-center hover:text-emerald-700 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back
          </button>
          <span>/</span>
          <Link to="/shop" className="hover:text-emerald-700 transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-emerald-700 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-stone-900 font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Image */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-square rounded-3xl overflow-hidden bg-stone-50 border border-stone-100"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* Product Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold tracking-wider mb-4 uppercase">
                {product.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4 leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'fill-stone-200 text-stone-200'}`} />
                  ))}
                </div>
                <span className="text-sm font-medium text-stone-700">{product.rating} Rating</span>
                <span className="text-sm text-stone-400">({product.reviews} reviews)</span>
              </div>
            </div>

            <div className="mb-8">
              <span className="text-3xl font-bold text-stone-900">₹{product.price.toFixed(2)}</span>
            </div>

            <p className="text-stone-600 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Add to Cart Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10 pb-10 border-b border-stone-100">
              <div className="flex items-center border border-stone-200 rounded-full bg-stone-50 w-32">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-stone-500 hover:text-emerald-700 transition-colors"
                >
                  -
                </button>
                <span className="flex-1 text-center font-medium text-stone-900">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-stone-500 hover:text-emerald-700 transition-colors"
                >
                  +
                </button>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-medium transition-all ${
                  isAdded ? 'bg-emerald-600' : 'bg-emerald-800 hover:bg-emerald-900'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-5 w-5" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-5 w-5" /> Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="flex items-center gap-3 text-sm text-stone-700">
                <Leaf className="h-5 w-5 text-emerald-600" />
                <span>100% Natural</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-stone-700">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <span>Quality Assured</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-stone-700">
                <Truck className="h-5 w-5 text-emerald-600" />
                <span>Fast Delivery</span>
              </div>
            </div>

            {/* Details Accordion (Simulated) */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-serif font-semibold text-stone-900 mb-3">Key Benefits</h3>
                <ul className="list-disc list-inside space-y-2 text-stone-600">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx}>{benefit}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-serif font-semibold text-stone-900 mb-3">Key Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ingredient, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-stone-100 text-stone-700 text-sm rounded-full">
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
