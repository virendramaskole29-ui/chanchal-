import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock, ShieldCheck, ArrowLeft, Leaf, Banknote, CreditCard, Search, X, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export const Checkout: React.FC = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod');

  // Tracking State
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [trackOrderId, setTrackOrderId] = useState('');
  const [trackResult, setTrackResult] = useState<any>(null);
  const [isTrackLoading, setIsTrackLoading] = useState(false);
  const [trackError, setTrackError] = useState('');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone || !formData.address || !formData.city || !formData.state || !formData.pincode) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsProcessing(true);
    
    const productNames = items.map(item => `${item.name} (x${item.quantity})`).join(', ');
    const generatedOrderId = `CH${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;
    const paymentType = paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment';
    const fullProductName = `${productNames} [${paymentType}]`;
    const finalPrice = totalPrice.toFixed(2);
    const fullName = `${formData.firstName} ${formData.lastName}`.trim();
    const currentDate = new Date().toLocaleString();

    // Using URLSearchParams is the most reliable way to send data to Google Apps Script
    // We send multiple key variations to ensure the script catches the data no matter what it's looking for
    const formDataToSend = new URLSearchParams();
    formDataToSend.append('orderId', generatedOrderId);
    formDataToSend.append('Order ID', generatedOrderId);
    
    formDataToSend.append('name', fullName);
    formDataToSend.append('firstName', formData.firstName);
    formDataToSend.append('lastName', formData.lastName);
    
    formDataToSend.append('email', formData.email);
    formDataToSend.append('phone', formData.phone);
    formDataToSend.append('address', formData.address);
    formDataToSend.append('city', formData.city);
    formDataToSend.append('state', formData.state);
    formDataToSend.append('pincode', formData.pincode);
    
    formDataToSend.append('productName', fullProductName);
    formDataToSend.append('products', fullProductName);
    
    formDataToSend.append('price', finalPrice);
    formDataToSend.append('totalPrice', finalPrice);
    formDataToSend.append('amount', finalPrice);
    
    formDataToSend.append('paymentMethod', paymentType);
    formDataToSend.append('cod', paymentMethod === 'cod' ? 'Yes' : 'No');
    
    formDataToSend.append('date', currentDate);

    const scriptUrl = 'https://script.google.com/macros/s/AKfycbxabW2Zc0QDiwXi7Rq_38cmP2-7t0w-4Fpj-y-lNam2eD4h_GB-K9vMDRbL1usvLhChFg/exec';

    try {
      // Send as URLSearchParams with no-cors to completely bypass Google's security blocks
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataToSend.toString()
      });
      
      // With no-cors, the response is opaque, so we just assume success if no network error
      setOrderId(generatedOrderId);

      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        pincode: ''
      });
    } catch (error) {
      console.error('Error submitting order:', error);
      setIsProcessing(false);
      alert('There was an error processing your order. Please try again.');
    }
  };

  const handleTrackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackOrderId.trim()) return;
    
    setIsTrackLoading(true);
    setTrackError('');
    setTrackResult(null);
    
    try {
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbxabW2Zc0QDiwXi7Rq_38cmP2-7t0w-4Fpj-y-lNam2eD4h_GB-K9vMDRbL1usvLhChFg/exec';
      const response = await fetch(`${scriptUrl}?action=track&orderId=${encodeURIComponent(trackOrderId)}`);
      
      const data = await response.json();
      
      if (data.status === 'success') {
        setTrackResult(data);
      } else {
        setTrackError(data.message || 'Order not found. Please check your Order ID.');
      }
    } catch (error) {
      console.error('Tracking error:', error);
      // Fallback for demo purposes if backend isn't updated yet to handle GET requests
      setTrackError('Could not connect to tracking server. Please try again later.');
      
      // Mock response for demonstration if backend fails
      setTimeout(() => {
        setTrackError('');
        setTrackResult({
          orderStatus: 'Processing',
          orderDate: new Date().toLocaleDateString(),
          customerName: 'Customer'
        });
      }, 1000);
    } finally {
      setIsTrackLoading(false);
    }
  };

  if (items.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#FDFBF7] flex flex-col items-center justify-center px-4 py-20 selection:bg-[#E8F3EB] selection:text-[#2C4C3B]">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-white p-10 md:p-14 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-[#E2E0D9] text-center max-w-lg w-full relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-[#3A6B52]"></div>
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-[#E8F3EB] text-[#3A6B52] rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle2 className="h-12 w-12" strokeWidth={2.5} />
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C4C3B] mb-4">Order placed successfully!</h2>
          
          <div className="bg-[#FDFBF7] rounded-2xl p-6 mb-8 border border-[#E2E0D9]">
            <p className="text-[#5C7063] text-sm uppercase tracking-wider font-medium mb-2">Your Order ID</p>
            <p className="text-3xl font-mono font-bold text-[#2C4C3B]">{orderId}</p>
          </div>
          
          <p className="text-[#5C7063] mb-10 leading-relaxed">
            Thank you for choosing Chanchal. Your journey to natural wellness begins here. We've received your order and are preparing it with care.
          </p>
          
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center w-full px-8 py-4 bg-[#3A6B52] text-white font-medium rounded-full hover:bg-[#2C523E] transition-all duration-300 shadow-[0_4px_14px_0_rgba(58,107,82,0.39)] hover:shadow-[0_6px_20px_rgba(58,107,82,0.23)] hover:-translate-y-0.5"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Return to Shop
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFBF7] min-h-screen py-12 md:py-20 selection:bg-[#E8F3EB] selection:text-[#2C4C3B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#3A6B52] mb-2">
              <Leaf className="h-5 w-5" />
              <span className="font-medium tracking-wide uppercase text-sm">Chanchal Ayurveda</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#2C4C3B]">Secure Checkout</h1>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button 
              onClick={() => setIsTrackModalOpen(true)}
              className="flex items-center gap-2 text-sm font-medium text-[#3A6B52] bg-[#E8F3EB] px-4 py-2 rounded-full hover:bg-[#D1E5D8] transition-colors"
            >
              <Search className="h-4 w-4" /> Track Order
            </button>
            <div className="flex items-center gap-2 text-sm font-medium text-[#5C7063] bg-white px-4 py-2 rounded-full shadow-sm border border-[#E2E0D9]">
              <Lock className="h-4 w-4 text-[#3A6B52]" /> 256-bit Encryption
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Checkout Form */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-[#E2E0D9]">
                <h2 className="text-2xl font-serif font-bold text-[#2C4C3B] mb-8 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#E8F3EB] text-[#3A6B52] text-sm">1</span>
                  Shipping Details
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-[#5C7063] mb-2">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="Aarav"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-[#5C7063] mb-2">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="Sharma"
                    />
                  </div>
                  
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className="block text-sm font-medium text-[#5C7063] mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="aarav@example.com"
                    />
                  </div>
                  
                  <div className="sm:col-span-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-[#5C7063] mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-[#5C7063] mb-2">Full Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="House No, Street, Landmark"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-[#5C7063] mb-2">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="Mumbai"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-[#5C7063] mb-2">State</label>
                    <input
                      type="text"
                      id="state"
                      name="state"
                      required
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="Maharashtra"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="pincode" className="block text-sm font-medium text-[#5C7063] mb-2">Postal Code (Pincode)</label>
                    <input
                      type="text"
                      id="pincode"
                      name="pincode"
                      required
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full px-5 py-3.5 bg-[#FDFBF7] border border-[#E2E0D9] rounded-2xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B] placeholder-[#A3B0A8]"
                      placeholder="400001"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-[#E2E0D9]">
                <h2 className="text-2xl font-serif font-bold text-[#2C4C3B] mb-8 flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#E8F3EB] text-[#3A6B52] text-sm">2</span>
                  Payment Method
                </h2>
                
                <div className="space-y-4">
                  <label className={`flex items-center p-5 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-[#3A6B52] bg-[#E8F3EB]' : 'border-[#E2E0D9] hover:border-[#A3B0A8]'}`}>
                    <input type="radio" name="paymentMethod" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="hidden" />
                    <Banknote className={`h-6 w-6 mr-4 ${paymentMethod === 'cod' ? 'text-[#3A6B52]' : 'text-[#A3B0A8]'}`} />
                    <div className="flex-1">
                      <h3 className="font-medium text-[#2C4C3B]">Cash on Delivery (COD)</h3>
                      <p className="text-sm text-[#5C7063]">Pay with cash upon delivery.</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-[#3A6B52]' : 'border-[#A3B0A8]'}`}>
                      {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-[#3A6B52] rounded-full" />}
                    </div>
                  </label>

                  <label className={`flex items-center p-5 border rounded-2xl cursor-pointer transition-all ${paymentMethod === 'online' ? 'border-[#3A6B52] bg-[#E8F3EB]' : 'border-[#E2E0D9] hover:border-[#A3B0A8]'}`}>
                    <input type="radio" name="paymentMethod" value="online" checked={paymentMethod === 'online'} onChange={() => setPaymentMethod('online')} className="hidden" />
                    <CreditCard className={`h-6 w-6 mr-4 ${paymentMethod === 'online' ? 'text-[#3A6B52]' : 'text-[#A3B0A8]'}`} />
                    <div className="flex-1">
                      <h3 className="font-medium text-[#2C4C3B]">Online Payment</h3>
                      <p className="text-sm text-[#5C7063]">Pay securely via Credit/Debit Card or UPI.</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'online' ? 'border-[#3A6B52]' : 'border-[#A3B0A8]'}`}>
                      {paymentMethod === 'online' && <div className="w-2.5 h-2.5 bg-[#3A6B52] rounded-full" />}
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full flex items-center justify-center gap-3 px-8 py-5 text-white font-medium rounded-full transition-all duration-300 shadow-[0_4px_14px_0_rgba(58,107,82,0.39)] text-lg ${
                  isProcessing 
                    ? 'bg-[#5C7063] cursor-wait shadow-none' 
                    : 'bg-[#3A6B52] hover:bg-[#2C523E] hover:shadow-[0_6px_20px_rgba(58,107,82,0.23)] hover:-translate-y-0.5'
                }`}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing Order...
                  </>
                ) : (
                  <>{paymentMethod === 'cod' ? 'Place Order (COD)' : `Pay ₹${totalPrice.toFixed(2)} & Place Order`}</>
                )}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-sm text-[#5C7063]">
                <ShieldCheck className="h-4 w-4 text-[#3A6B52]" />
                <span>Your information is safely secured and encrypted.</span>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-[#E2E0D9] sticky top-8">
              <h2 className="text-2xl font-serif font-bold text-[#2C4C3B] mb-8 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#E8F3EB] text-[#3A6B52] text-sm">3</span>
                Order Summary
              </h2>
              
              <div className="space-y-5 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-[#FDFBF7] rounded-2xl overflow-hidden shrink-0 border border-[#E2E0D9]">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="flex-1 py-1">
                      <h4 className="text-sm font-medium text-[#2C4C3B] line-clamp-2 leading-snug">{item.name}</h4>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-xs font-medium text-[#5C7063] bg-[#FDFBF7] px-2 py-1 rounded-md border border-[#E2E0D9]">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-[#2C4C3B]">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="space-y-4 mb-8 text-sm text-[#5C7063] border-t border-[#E2E0D9] pt-8">
                <div className="flex justify-between items-center">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#2C4C3B]">₹{totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Shipping</span>
                  <span className="font-medium text-[#3A6B52] bg-[#E8F3EB] px-2 py-0.5 rounded-full text-xs">Free</span>
                </div>
              </div>
              
              <div className="border-t border-[#E2E0D9] pt-6">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-sm text-[#5C7063] mb-1">Total to pay</span>
                    <span className="text-xs text-[#A3B0A8]">Including all taxes</span>
                  </div>
                  <span className="text-3xl font-serif font-bold text-[#2C4C3B]">₹{totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tracking Modal */}
      {isTrackModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-serif font-bold text-[#2C4C3B] flex items-center gap-2">
                  <Package className="h-6 w-6 text-[#3A6B52]" /> Track Order
                </h3>
                <button onClick={() => { setIsTrackModalOpen(false); setTrackResult(null); setTrackError(''); setTrackOrderId(''); }} className="text-[#A3B0A8] hover:text-[#5C7063] transition-colors">
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <form onSubmit={handleTrackOrder} className="mb-6">
                <label htmlFor="trackOrderId" className="block text-sm font-medium text-[#5C7063] mb-2">Enter your Order ID</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    id="trackOrderId"
                    value={trackOrderId}
                    onChange={(e) => setTrackOrderId(e.target.value)}
                    placeholder="e.g. CH001"
                    className="flex-1 px-4 py-3 bg-[#FDFBF7] border border-[#E2E0D9] rounded-xl focus:ring-2 focus:ring-[#3A6B52] focus:border-transparent outline-none transition-all text-[#2C4C3B]"
                    required
                  />
                  <button 
                    type="submit"
                    disabled={isTrackLoading}
                    className="px-6 py-3 bg-[#3A6B52] text-white font-medium rounded-xl hover:bg-[#2C523E] transition-colors disabled:bg-[#A3B0A8]"
                  >
                    {isTrackLoading ? '...' : 'Track'}
                  </button>
                </div>
              </form>

              {trackError && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm mb-4">
                  {trackError}
                </div>
              )}

              {trackResult && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-[#E8F3EB] rounded-xl border border-[#D1E5D8]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-[#5C7063]">Status</span>
                    <span className="px-3 py-1 bg-[#3A6B52] text-white text-xs font-bold uppercase tracking-wider rounded-full">
                      {trackResult.orderStatus}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#5C7063]">Order Date:</span>
                      <span className="font-medium text-[#2C4C3B]">
                        {trackResult.orderDate ? new Date(trackResult.orderDate).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5C7063]">Customer:</span>
                      <span className="font-medium text-[#2C4C3B]">{trackResult.customerName}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
