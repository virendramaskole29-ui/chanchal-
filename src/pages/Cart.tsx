import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export const Cart: React.FC = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-stone-50 flex flex-col items-center justify-center px-4 py-20">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 text-center max-w-md w-full">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-3">Your cart is empty</h2>
          <p className="text-stone-500 mb-8">Looks like you haven't added any Ayurvedic goodness to your cart yet.</p>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center w-full px-6 py-3.5 bg-emerald-800 text-white font-medium rounded-full hover:bg-emerald-900 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-8">Shopping Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="bg-white rounded-3xl shadow-sm border border-stone-100 overflow-hidden">
              <ul className="divide-y divide-stone-100">
                {items.map((item) => (
                  <motion.li 
                    key={item.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
                  >
                    <Link to={`/product/${item.id}`} className="shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-stone-50 rounded-2xl overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    
                    <div className="flex-1 flex flex-col w-full">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link to={`/product/${item.id}`} className="text-lg font-serif font-semibold text-stone-900 hover:text-emerald-700 transition-colors">
                            {item.name}
                          </Link>
                          <p className="text-sm text-stone-500 mt-1">{item.category}</p>
                        </div>
                        <p className="text-lg font-bold text-stone-900">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      
                      <div className="flex items-center justify-between mt-auto pt-4">
                        <div className="flex items-center border border-stone-200 rounded-full bg-stone-50">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 py-1.5 text-stone-500 hover:text-emerald-700 transition-colors"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-medium text-stone-900 text-sm">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-1.5 text-stone-500 hover:text-emerald-700 transition-colors"
                          >
                            +
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-400 hover:text-red-500 transition-colors flex items-center gap-1 text-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="hidden sm:inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-96 shrink-0">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-stone-100 sticky top-28">
              <h2 className="text-xl font-serif font-bold text-stone-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-stone-900">₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-emerald-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="font-medium text-stone-900">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t border-stone-100 pt-6 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-stone-900">Total</span>
                  <span className="text-2xl font-bold text-stone-900">₹{totalPrice.toFixed(2)}</span>
                </div>
              </div>
              
              <button
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-emerald-800 text-white font-medium rounded-full hover:bg-emerald-900 transition-colors shadow-md hover:shadow-lg"
              >
                Proceed to Checkout <ArrowRight className="h-5 w-5" />
              </button>
              
              <div className="mt-6 text-center">
                <Link to="/shop" className="text-sm text-emerald-700 font-medium hover:text-emerald-800 transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
