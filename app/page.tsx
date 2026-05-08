export default function HomePage() {
  const features = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: 'BPA-Free Materials',
      description: 'Crafted from premium, food-grade materials that keep your water pure and safe.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: '24-Hour Insulation',
      description: 'Double-wall vacuum insulation keeps drinks cold 24hrs or hot for 12 hours.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
      title: 'Minimalist Design',
      description: 'Sleek, contemporary aesthetics that complement your modern lifestyle.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
      title: 'Eco-Friendly',
      description: 'Sustainable manufacturing process with recyclable components and packaging.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
      ),
      title: 'Leak-Proof Lid',
      description: 'Precision-engineered cap ensures zero leaks, even when tossed in your bag.',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
        </svg>
      ),
      title: '750ml Capacity',
      description: 'The perfect size — enough for a full workout or a day at the office.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-indigo-100 rounded-full opacity-40 blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-purple-100 rounded-full opacity-40 blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
                New Collection 2024
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Hydration,
                <span className="block text-indigo-500">Reimagined.</span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
                Meet the modern water bottle designed for those who value simplicity, quality, and sustainability. Stay hydrated in style.
              </p>
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a href="/checkout" className="btn-primary">
                  Shop Now — ₹999
                </a>
                <a href="#features" className="btn-secondary">
                  Learn More
                </a>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-2">
                  {['bg-indigo-400','bg-purple-400','bg-pink-400','bg-blue-400'].map((color, i) => (
                    <div key={i} className={`w-8 h-8 ${color} rounded-full border-2 border-white`}></div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(s => (
                      <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">4.9 · 2,400+ happy customers</p>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-3xl transform rotate-3 scale-105 opacity-50"></div>
                <div className="relative bg-white rounded-3xl shadow-2xl p-8 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=600&fit=crop&crop=center"
                    alt="Modern Water Bottle"
                    className="w-72 h-80 object-cover rounded-2xl"
                  />
                  <div className="absolute top-4 right-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    NEW
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Leak-Proof</p>
                    <p className="text-xs text-gray-500">Guaranteed</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg px-4 py-3">
                  <p className="text-xs text-gray-500">Price</p>
                  <p className="text-lg font-extrabold text-indigo-600">₹999</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '750ml', label: 'Capacity' },
              { value: '24hr', label: 'Cold Retention' },
              { value: '100%', label: 'BPA-Free' },
              { value: '2400+', label: 'Happy Customers' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-extrabold">{stat.value}</p>
                <p className="text-indigo-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Built for Modern Life</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">Every detail thoughtfully designed to enhance your daily hydration experience.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="group p-6 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:shadow-md transition-all duration-200 bg-white hover:bg-indigo-50/30">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-200">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="product" className="py-24 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=700&fit=crop&crop=center"
                  alt="Water Bottle Product Shot"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur rounded-2xl shadow-lg p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900">Bottle Pro</p>
                  <p className="text-sm text-gray-500">Modern Edition</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-extrabold text-indigo-600">₹999</p>
                  <p className="text-xs text-gray-400 line-through">₹1,499</p>
                </div>
              </div>
            </div>
            <div>
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-widest">Featured Product</span>
              <h2 className="text-4xl font-extrabold text-gray-900 mt-2 mb-6">The Bottle Pro</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                The pinnacle of hydration technology meets minimalist design. Engineered for durability, optimized for convenience, and styled for the modern individual.
              </p>
              <ul className="space-y-3 mb-10">
                {[
                  'Premium 18/8 stainless steel construction',
                  'Triple-wall vacuum insulation technology',
                  'Wide-mouth opening for easy cleaning',
                  'Ergonomic grip handle design',
                  'Available in 5 modern colorways',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4">
                <a href="/checkout" className="btn-primary">
                  Order Now — ₹999
                </a>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                  Free shipping above ₹500
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">What Customers Say</h2>
            <p className="text-gray-500 text-lg">Join thousands of satisfied customers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Priya S.', review: 'Absolutely love this bottle! It keeps my water cold all day at work. The design is so sleek and modern.', rating: 5 },
              { name: 'Rahul M.', review: 'Best investment I made this year. The leak-proof lid is incredible — no more soggy bags!', rating: 5 },
              { name: 'Ananya K.', review: 'Stunning quality and minimal design. Looks amazing on my desk and performs even better.', rating: 5 },
            ].map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-1 mb-3">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="1">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">&ldquo;{t.review}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-400">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4">Ready to Hydrate Better?</h2>
          <p className="text-indigo-200 text-lg mb-8">Get your Bottle Pro today and experience modern hydration.</p>
          <a href="/checkout" className="inline-block bg-white text-indigo-600 font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl hover:bg-indigo-50 transition-all duration-200 text-lg">
            Get Yours for ₹999
          </a>
        </div>
      </section>
    </div>
  );
}