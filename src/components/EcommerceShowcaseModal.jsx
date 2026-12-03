import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ExternalLink,
  ShoppingCart,
  Search,
  CheckCircle2,
  Plus,
  Minus,
  Trash2,
  Heart,
  Layers,
  Store,
  BarChart3,
  Package,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const GODAVARI_PRODUCTS = [
  {
    id: 'gp-1',
    name: 'Avakaya Mango Pickle',
    category: 'Mango Pickles',
    price250: 180,
    desc: 'Classic Andhra-style raw mango pickle crafted in traditional home-style proportions (sample item).',
    ingredients: 'Sample: Raw Mango, Mustard Powder, Red Chilli, Groundnut Oil, Salt',
    weights: ['250g', '500g', '1kg'],
    badge: 'Best Seller',
    inStock: true
  },
  {
    id: 'gp-2',
    name: 'Gongura Pickle',
    category: 'Vegetable Pickles',
    price250: 165,
    desc: 'Tangy sorrel leaves blended with roasted spices for an authentic coastal Andhra flavour (sample item).',
    ingredients: 'Sample: Fresh Gongura Leaves, Red Chilli, Garlic, Fenugreek, Oil',
    weights: ['250g', '500g', '1kg'],
    badge: 'Popular',
    inStock: true
  },
  {
    id: 'gp-3',
    name: 'Boneless Chicken Pickle',
    category: 'Non-Vegetarian Pickles',
    price250: 320,
    desc: 'Tender boneless chicken pieces slow-cooked with aromatic spices (sample item).',
    ingredients: 'Sample: Boneless Chicken, Ginger-Garlic, Spices, Cold-Pressed Oil',
    weights: ['250g', '500g'],
    badge: 'Chef Special',
    inStock: true
  },
  {
    id: 'gp-4',
    name: 'Pandumirchi Pickle',
    category: 'Traditional Specialties',
    price250: 170,
    desc: 'Vibrant ripe red chilli pickle balanced with tamarind and traditional seasoning (sample item).',
    ingredients: 'Sample: Ripe Red Chillies, Tamarind, Fenugreek, Salt, Oil',
    weights: ['250g', '500g'],
    badge: 'Traditional',
    inStock: true
  }
];

const NOVAMART_PRODUCTS = [
  {
    id: 'nm-1',
    name: 'AeroSound Wireless ANC Headphones',
    category: 'Electronics',
    brand: 'NovaAudio',
    price: 4999,
    desc: 'Active noise-cancelling over-ear headphones with 35h battery life (sample demo item).',
    variants: ['Midnight Blue', 'Arctic White'],
    inStock: true,
    badge: 'Trending'
  },
  {
    id: 'nm-2',
    name: 'Minimalist Oxford Casual Shirt',
    category: 'Fashion',
    brand: 'UrbanWeave',
    price: 1499,
    desc: 'Breathable cotton-blend tailored shirt for everyday smart-casual wear (sample demo item).',
    variants: ['Size M', 'Size L', 'Size XL'],
    inStock: true,
    badge: 'Best Seller'
  },
  {
    id: 'nm-3',
    name: 'Nordic Ceramic Desk Lamp',
    category: 'Home & Living',
    brand: 'LumaHome',
    price: 2299,
    desc: 'Warm ambient LED desk lamp with matte ceramic base (sample demo item).',
    variants: ['Warm White', 'Soft Blue'],
    inStock: true,
    badge: 'New'
  },
  {
    id: 'nm-4',
    name: 'ProGrip Fitness Resistance Set',
    category: 'Sports & Fitness',
    brand: 'PulseFit',
    price: 1199,
    desc: 'Multi-tension resistance bands with ergonomic handles for home workouts (sample demo item).',
    variants: ['Standard Set'],
    inStock: true,
    badge: 'Popular'
  }
];

export default function EcommerceShowcaseModal({ project, onClose }) {
  const isGodavari = project?.id === 'godavari-pickles-store';

  // Dedicated White & Blue Theme Tokens
  const palette = isGodavari
    ? {
        bg: '#FFFFFF',
        surface: '#EFF6FF',
        primary: '#2563EB',
        navy: '#102A43',
        accent: '#60A5FA',
        text: '#172554',
        border: '#BFDBFE'
      }
    : {
        bg: '#FFFFFF',
        surface: '#F5F9FF',
        primary: '#1D4ED8',
        navy: '#0F172A',
        accent: '#38BDF8',
        text: '#0F172A',
        border: '#DBEAFE'
      };

  const [modalTab, setModalTab] = useState('case-study'); // 'case-study' | 'demo'
  const [demoPage, setDemoPage] = useState('home'); // 'home' | 'shop' | 'detail' | 'cart' | 'admin'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(
    isGodavari ? GODAVARI_PRODUCTS[0] : NOVAMART_PRODUCTS[0]
  );
  const [selectedWeight, setSelectedWeight] = useState('250g');
  const [selectedVariant, setSelectedVariant] = useState('Midnight Blue');
  const [detailQty, setDetailQty] = useState(1);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  useEffect(() => {
    if (!project) return;
    setModalTab('case-study');
    setDemoPage('home');
    setSelectedCategory('All');
    setSearchQuery('');
    setCart([]);
    setWishlist([]);
    setCouponApplied(false);
    setSelectedProduct(isGodavari ? GODAVARI_PRODUCTS[0] : NOVAMART_PRODUCTS[0]);
  }, [project, isGodavari]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const products = isGodavari ? GODAVARI_PRODUCTS : NOVAMART_PRODUCTS;
  const categories = isGodavari
    ? ['All', 'Mango Pickles', 'Vegetable Pickles', 'Non-Vegetarian Pickles', 'Traditional Specialties']
    : ['All', 'Electronics', 'Fashion', 'Home & Living', 'Sports & Fitness'];

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchSearch =
        !searchQuery.trim() ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.price250 || a.price) - (b.price250 || b.price));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.price250 || b.price) - (a.price250 || a.price));
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const getProductPrice = (item, weight) => {
    if (!isGodavari) return item.price;
    const mult = weight === '1kg' ? 3.6 : weight === '500g' ? 1.9 : 1;
    return Math.round(item.price250 * mult);
  };

  const addToCart = (item, optionLabel, qty = 1) => {
    const unitPrice = getProductPrice(item, optionLabel);
    setCart((prev) => {
      const key = `${item.id}-${optionLabel}`;
      const existing = prev.find((c) => c.key === key);
      if (existing) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + qty } : c));
      }
      return [...prev, { key, id: item.id, name: item.name, option: optionLabel, unitPrice, qty }];
    });
  };

  const updateCartQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.key === key ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} Presentation`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9700,
          background: 'rgba(15, 23, 42, 0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{
            width: '100%',
            maxWidth: '980px',
            maxHeight: '92vh',
            overflowY: 'auto',
            borderRadius: '20px',
            background: palette.bg,
            color: palette.text,
            border: `1px solid ${palette.border}`,
            boxShadow: '0 24px 60px rgba(15, 23, 42, 0.35)',
            position: 'relative'
          }}
        >
          {/* Sticky Top Bar */}
          <div
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(12px)',
              borderBottom: `1px solid ${palette.border}`,
              padding: '1rem 1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    padding: '0.2rem 0.6rem',
                    borderRadius: '9999px',
                    background: palette.surface,
                    color: palette.primary,
                    border: `1px solid ${palette.border}`
                  }}
                >
                  {project.statusBadge}
                </span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    color: '#64748B'
                  }}
                >
                  White &amp; Blue Identity
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: palette.navy, marginTop: '0.25rem' }}>
                {project.title}
              </h3>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
              <button
                onClick={() => setModalTab('case-study')}
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  background: modalTab === 'case-study' ? palette.primary : palette.surface,
                  color: modalTab === 'case-study' ? '#FFFFFF' : palette.navy,
                  border: `1px solid ${palette.border}`
                }}
              >
                Case Study
              </button>
              <button
                onClick={() => setModalTab('demo')}
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: '9999px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  background: modalTab === 'demo' ? palette.primary : palette.surface,
                  color: modalTab === 'demo' ? '#FFFFFF' : palette.navy,
                  border: `1px solid ${palette.border}`
                }}
              >
                Interactive UI Demo
              </button>
              <button
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: palette.surface,
                  color: palette.navy,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: `1px solid ${palette.border}`
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Modal Body */}
          <div style={{ padding: '1.5rem' }}>
            {modalTab === 'case-study' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                {/* Overview & Problem/Solution */}
                <div
                  style={{
                    padding: '1.35rem',
                    borderRadius: '14px',
                    background: palette.surface,
                    border: `1px solid ${palette.border}`
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: palette.primary, marginBottom: '0.35rem' }}>
                    OVERVIEW
                  </div>
                  <p style={{ fontSize: '0.96rem', color: palette.text, lineHeight: 1.68 }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                  <div style={{ padding: '1.2rem', borderRadius: '14px', border: `1px solid ${palette.border}`, background: '#FFFFFF' }}>
                    <h4 style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: palette.primary, marginBottom: '0.45rem' }}>
                      PROBLEM STATEMENT
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
                      {project.problemStatement}
                    </p>
                  </div>
                  <div style={{ padding: '1.2rem', borderRadius: '14px', border: `1px solid ${palette.border}`, background: '#FFFFFF' }}>
                    <h4 style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: palette.primary, marginBottom: '0.45rem' }}>
                      PROPOSED SOLUTION
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6 }}>
                      {project.proposedSolution}
                    </p>
                  </div>
                </div>

                {/* Implemented vs Proposed Features */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                  <div style={{ padding: '1.2rem', borderRadius: '14px', background: palette.surface, border: `1px solid ${palette.border}` }}>
                    <h4 style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: palette.primary, marginBottom: '0.65rem' }}>
                      IMPLEMENTED IN UI DEMO
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {project.implementedFeatures.map((f, i) => (
                        <div key={i} style={{ display: 'flex', gap: '0.45rem', fontSize: '0.88rem', color: palette.navy }}>
                          <CheckCircle2 size={15} color={palette.primary} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div style={{ padding: '1.2rem', borderRadius: '14px', background: '#FFFFFF', border: `1px solid ${palette.border}` }}>
                    <h4 style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: '#475569', marginBottom: '0.65rem' }}>
                      PROPOSED FULL-STACK ARCHITECTURE
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {project.proposedFeatures.map((f, i) => (
                        <div key={i} style={{ display: 'flex', gap: '0.45rem', fontSize: '0.88rem', color: '#475569' }}>
                          <Layers size={15} color={palette.accent} style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tech Stack & Genuine Links */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    paddingTop: '0.85rem',
                    borderTop: `1px solid ${palette.border}`
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: '0.75rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 700,
                          padding: '0.25rem 0.65rem',
                          borderRadius: '9999px',
                          background: palette.surface,
                          color: palette.primary,
                          border: `1px solid ${palette.border}`
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 700,
                        padding: '0.35rem 0.75rem',
                        borderRadius: '9999px',
                        background: palette.surface,
                        color: '#475569',
                        border: `1px solid ${palette.border}`
                      }}
                    >
                      Live Demo: Coming Soon
                    </span>

                    {project.referenceUrl && (
                      <a
                        href={project.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.45rem 0.9rem',
                          borderRadius: '9999px',
                          background: palette.primary,
                          color: '#FFFFFF',
                          fontSize: '0.82rem',
                          fontWeight: 700
                        }}
                      >
                        <span>{project.referenceLabel || 'View Reference Store'}</span>
                        <ExternalLink size={14} />
                      </a>
                    )}

                    <button
                      onClick={() => setModalTab('demo')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.45rem 0.95rem',
                        borderRadius: '9999px',
                        background: palette.navy,
                        color: '#FFFFFF',
                        fontSize: '0.82rem',
                        fontWeight: 700
                      }}
                    >
                      <span>Launch Interactive UI</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Interactive Storefront UI Demo */
              <div
                style={{
                  borderRadius: '16px',
                  border: `1px solid ${palette.border}`,
                  overflow: 'hidden',
                  background: palette.bg
                }}
              >
                {/* Storefront Navbar */}
                <div
                  style={{
                    background: palette.surface,
                    borderBottom: `1px solid ${palette.border}`,
                    padding: '0.85rem 1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.65rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, color: palette.navy }}>
                    <Store size={18} color={palette.primary} />
                    <span>{isGodavari ? 'Godavari Pickles' : 'NovaMart'}</span>
                    <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: palette.primary }}>
                      (Sample Demo)
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {[
                      { id: 'home', label: 'Home' },
                      { id: 'shop', label: isGodavari ? 'Shop' : 'Discover' },
                      { id: 'detail', label: 'Product' },
                      { id: 'cart', label: `Cart (${cart.reduce((s, i) => s + i.qty, 0)})` },
                      { id: 'admin', label: 'Admin' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setDemoPage(tab.id)}
                        style={{
                          padding: '0.35rem 0.72rem',
                          borderRadius: '8px',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          background: demoPage === tab.id ? palette.primary : '#FFFFFF',
                          color: demoPage === tab.id ? '#FFFFFF' : palette.navy,
                          border: `1px solid ${palette.border}`
                        }}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Storefront Content */}
                <div style={{ padding: '1.25rem' }}>
                  {demoPage === 'home' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                      <div
                        style={{
                          padding: '1.75rem',
                          borderRadius: '14px',
                          background: `linear-gradient(135deg, ${palette.navy} 0%, ${palette.primary} 100%)`,
                          color: '#FFFFFF'
                        }}
                      >
                        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: palette.accent, marginBottom: '0.4rem' }}>
                          {isGodavari ? 'TRADITIONAL ANDHRA FLAVOURS' : 'MODERN MULTI-CATEGORY RETAIL'}
                        </div>
                        <h4 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem' }}>
                          {isGodavari ? 'A Taste of Andhra, Delivered Fresh.' : 'Discover More. Shop Smarter.'}
                        </h4>
                        <p style={{ fontSize: '0.9rem', color: '#E2E8F0', maxWidth: '520px', marginBottom: '1rem' }}>
                          {project.subtitle} Explore sample catalogue items, test weight/variant selection, and interact with the live cart state.
                        </p>
                        <button
                          onClick={() => setDemoPage('shop')}
                          style={{
                            padding: '0.55rem 1.15rem',
                            borderRadius: '9999px',
                            background: '#FFFFFF',
                            color: palette.primary,
                            fontWeight: 800,
                            fontSize: '0.84rem'
                          }}
                        >
                          {isGodavari ? 'Shop Pickles' : 'Explore Catalogue'}
                        </button>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
                        {categories.filter((c) => c !== 'All').map((cat) => (
                          <button
                            key={cat}
                            onClick={() => {
                              setSelectedCategory(cat);
                              setDemoPage('shop');
                            }}
                            style={{
                              padding: '0.9rem',
                              borderRadius: '12px',
                              background: palette.surface,
                              border: `1px solid ${palette.border}`,
                              textAlign: 'left',
                              fontWeight: 700,
                              fontSize: '0.86rem',
                              color: palette.navy
                            }}
                          >
                            {cat} →
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {demoPage === 'shop' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {/* Search & Sort */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.45rem',
                            padding: '0.45rem 0.75rem',
                            borderRadius: '10px',
                            border: `1px solid ${palette.border}`,
                            background: palette.surface,
                            flex: '1 1 220px'
                          }}
                        >
                          <Search size={15} color={palette.primary} />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search sample products..."
                            style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%', fontSize: '0.85rem', color: palette.navy }}
                          />
                        </div>

                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value)}
                          aria-label="Sort products"
                          style={{
                            padding: '0.45rem 0.75rem',
                            borderRadius: '10px',
                            border: `1px solid ${palette.border}`,
                            background: '#FFFFFF',
                            fontSize: '0.82rem',
                            color: palette.navy
                          }}
                        >
                          <option value="featured">Sort: Featured</option>
                          <option value="price-asc">Price: Low to High</option>
                          <option value="price-desc">Price: High to Low</option>
                        </select>
                      </div>

                      {/* Category Pills */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                              padding: '0.32rem 0.72rem',
                              borderRadius: '9999px',
                              fontSize: '0.76rem',
                              fontWeight: 700,
                              background: selectedCategory === cat ? palette.primary : palette.surface,
                              color: selectedCategory === cat ? '#FFFFFF' : palette.navy,
                              border: `1px solid ${palette.border}`
                            }}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      {/* Product Grid */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.9rem' }}>
                        {filteredProducts.map((item) => {
                          const defaultOpt = isGodavari ? item.weights[0] : item.variants[0];
                          const isWished = wishlist.includes(item.id);
                          return (
                            <div
                              key={item.id}
                              style={{
                                padding: '1rem',
                                borderRadius: '12px',
                                border: `1px solid ${palette.border}`,
                                background: '#FFFFFF',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                gap: '0.65rem'
                              }}
                            >
                              <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                                  <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: palette.primary }}>
                                    {item.badge}
                                  </span>
                                  {!isGodavari && (
                                    <button
                                      onClick={() => toggleWishlist(item.id)}
                                      aria-label="Toggle wishlist"
                                      style={{ color: isWished ? palette.primary : '#94A3B8' }}
                                    >
                                      <Heart size={15} fill={isWished ? palette.primary : 'none'} />
                                    </button>
                                  )}
                                </div>
                                <h5 style={{ fontSize: '0.96rem', fontWeight: 800, color: palette.navy, marginBottom: '0.25rem' }}>
                                  {item.name}
                                </h5>
                                <p style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.45 }}>
                                  {item.desc}
                                </p>
                              </div>

                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: `1px solid ${palette.border}` }}>
                                <span style={{ fontWeight: 800, color: palette.navy, fontSize: '0.92rem' }}>
                                  ₹{getProductPrice(item, defaultOpt)}
                                </span>
                                <div style={{ display: 'flex', gap: '0.35rem' }}>
                                  <button
                                    onClick={() => {
                                      setSelectedProduct(item);
                                      setSelectedWeight(isGodavari ? item.weights[0] : '250g');
                                      setSelectedVariant(!isGodavari ? item.variants[0] : 'Standard');
                                      setDetailQty(1);
                                      setDemoPage('detail');
                                    }}
                                    style={{
                                      padding: '0.3rem 0.6rem',
                                      borderRadius: '8px',
                                      background: palette.surface,
                                      color: palette.navy,
                                      fontSize: '0.74rem',
                                      fontWeight: 700
                                    }}
                                  >
                                    Details
                                  </button>
                                  <button
                                    onClick={() => addToCart(item, defaultOpt, 1)}
                                    style={{
                                      padding: '0.3rem 0.65rem',
                                      borderRadius: '8px',
                                      background: palette.primary,
                                      color: '#FFFFFF',
                                      fontSize: '0.74rem',
                                      fontWeight: 700
                                    }}
                                  >
                                    + Cart
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {demoPage === 'detail' && selectedProduct && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
                      <div
                        style={{
                          padding: '1.5rem',
                          borderRadius: '14px',
                          background: palette.surface,
                          border: `1px solid ${palette.border}`,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          minHeight: '200px',
                          textAlign: 'center'
                        }}
                      >
                        <Package size={42} color={palette.primary} style={{ marginBottom: '0.65rem' }} />
                        <div style={{ fontWeight: 800, color: palette.navy }}>{selectedProduct.name}</div>
                        <div style={{ fontSize: '0.76rem', fontFamily: 'var(--font-mono)', color: palette.primary, marginTop: '0.25rem' }}>
                          {selectedProduct.category}
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <h4 style={{ fontSize: '1.25rem', fontWeight: 800, color: palette.navy }}>{selectedProduct.name}</h4>
                        <p style={{ fontSize: '0.88rem', color: '#475569' }}>{selectedProduct.desc}</p>
                        {isGodavari && (
                          <p style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: palette.primary }}>
                            {selectedProduct.ingredients}
                          </p>
                        )}

                        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: palette.primary }}>
                          ₹{getProductPrice(selectedProduct, isGodavari ? selectedWeight : selectedVariant) * detailQty}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                          {(isGodavari ? selectedProduct.weights : selectedProduct.variants).map((opt) => {
                            const active = (isGodavari ? selectedWeight : selectedVariant) === opt;
                            return (
                              <button
                                key={opt}
                                onClick={() => (isGodavari ? setSelectedWeight(opt) : setSelectedVariant(opt))}
                                style={{
                                  padding: '0.32rem 0.72rem',
                                  borderRadius: '8px',
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  background: active ? palette.primary : palette.surface,
                                  color: active ? '#FFFFFF' : palette.navy,
                                  border: `1px solid ${palette.border}`
                                }}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', border: `1px solid ${palette.border}`, borderRadius: '8px', padding: '0.25rem 0.5rem' }}>
                            <button onClick={() => setDetailQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={14} /></button>
                            <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{detailQty}</span>
                            <button onClick={() => setDetailQty((q) => q + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
                          </div>

                          <button
                            onClick={() => {
                              addToCart(selectedProduct, isGodavari ? selectedWeight : selectedVariant, detailQty);
                              setDemoPage('cart');
                            }}
                            style={{
                              padding: '0.5rem 1.1rem',
                              borderRadius: '10px',
                              background: palette.primary,
                              color: '#FFFFFF',
                              fontWeight: 700,
                              fontSize: '0.84rem'
                            }}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {demoPage === 'cart' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#64748B' }}>
                          <ShoppingCart size={32} color={palette.primary} style={{ marginBottom: '0.5rem' }} />
                          <p style={{ fontSize: '0.92rem' }}>Your sample cart is empty. Add items from the {isGodavari ? 'Shop' : 'Discover'} tab.</p>
                        </div>
                      ) : (
                        <>
                          {cart.map((item) => (
                            <div
                              key={item.key}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap',
                                gap: '0.75rem',
                                padding: '0.85rem',
                                borderRadius: '10px',
                                background: palette.surface,
                                border: `1px solid ${palette.border}`
                              }}
                            >
                              <div>
                                <div style={{ fontWeight: 700, color: palette.navy }}>{item.name}</div>
                                <div style={{ fontSize: '0.76rem', color: '#475569' }}>Option: {item.option} • ₹{item.unitPrice}</div>
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                                <button onClick={() => updateCartQty(item.key, -1)} style={{ padding: '0.25rem', borderRadius: '6px', background: '#FFFFFF' }}><Minus size={13} /></button>
                                <span style={{ fontWeight: 700 }}>{item.qty}</span>
                                <button onClick={() => updateCartQty(item.key, 1)} style={{ padding: '0.25rem', borderRadius: '6px', background: '#FFFFFF' }}><Plus size={13} /></button>
                                <button onClick={() => updateCartQty(item.key, -item.qty)} style={{ color: '#EF4444', marginLeft: '0.35rem' }} aria-label="Remove item"><Trash2 size={14} /></button>
                              </div>
                            </div>
                          ))}

                          {!isGodavari && (
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                              <input
                                type="text"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value)}
                                placeholder="Sample coupon (e.g. NOVA10)"
                                style={{ flex: 1, padding: '0.45rem 0.75rem', borderRadius: '8px', border: `1px solid ${palette.border}`, fontSize: '0.82rem' }}
                              />
                              <button
                                onClick={() => setCouponApplied(couponCode.trim().length > 0)}
                                style={{ padding: '0.45rem 0.85rem', borderRadius: '8px', background: palette.navy, color: '#FFFFFF', fontSize: '0.8rem', fontWeight: 700 }}
                              >
                                Apply
                              </button>
                            </div>
                          )}

                          <div style={{ padding: '1rem', borderRadius: '10px', border: `1px solid ${palette.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                              <div style={{ fontSize: '0.82rem', color: '#475569' }}>Sample Subtotal: ₹{subtotal}</div>
                              {discount > 0 && <div style={{ fontSize: '0.8rem', color: palette.primary }}>Demo Discount: -₹{discount}</div>}
                              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: palette.navy }}>Total: ₹{total}</div>
                            </div>
                            <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: '#64748B' }}>
                              Checkout requires backend integration
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {demoPage === 'admin' && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
                      {[
                        { icon: Package, title: 'Catalogue Manager', desc: `${products.length} sample items configured` },
                        { icon: BarChart3, title: 'Sales Overview', desc: 'Proposed analytics dashboard' },
                        { icon: ShieldCheck, title: 'Order Processing', desc: 'Proposed REST API workflow' }
                      ].map((card, i) => {
                        const Icon = card.icon;
                        return (
                          <div key={i} style={{ padding: '1rem', borderRadius: '12px', background: palette.surface, border: `1px solid ${palette.border}` }}>
                            <Icon size={20} color={palette.primary} style={{ marginBottom: '0.45rem' }} />
                            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: palette.navy }}>{card.title}</div>
                            <div style={{ fontSize: '0.78rem', color: '#475569', marginTop: '0.2rem' }}>{card.desc}</div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
