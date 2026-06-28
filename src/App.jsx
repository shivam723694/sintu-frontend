import React, { useEffect, useMemo, useState } from 'react';
import { CartProvider } from './CartContext';
import { WishlistProvider } from './WishlistContext';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Collections from './components/Collections';
import Shop from './components/Shop';
import CustomOrder from './components/CustomOrder';
import Story from './components/Story';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Delivery from './components/Delivery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import ConfirmModal from './components/ConfirmModal';
import QuickViewModal from './components/QuickViewModal';

const CATEGORY_SLUGS = {
  all: 'all',
  clocks: 'wall-clocks',
  lamps: 'lamps-lanterns',
  string: 'string-lights',
};

const SLUG_CATEGORIES = Object.entries(CATEGORY_SLUGS).reduce((acc, [category, slug]) => {
  acc[slug] = category;
  return acc;
}, {});

const pageTitles = {
  collections: 'Collections',
  shop: 'Shop',
  'custom-order': 'Custom Order',
  'our-story': 'Our Story',
  reviews: 'Reviews',
  gallery: 'Gallery',
  delivery: 'Delivery & Care',
  contact: 'Contact',
};

function getRoute(pathname) {
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { name: 'home', slug: '' };
  }

  if (segments[0] === 'shop') {
    const category = SLUG_CATEGORIES[segments[1]] || (segments[1] ? null : 'all');
    return category
      ? { name: 'shop', slug: 'shop', category }
      : { name: 'not-found', slug: segments.join('/') };
  }

  if (pageTitles[segments[0]] && segments.length === 1) {
    return { name: segments[0], slug: segments[0] };
  }

  return { name: 'not-found', slug: segments.join('/') };
}

function navigateTo(path) {
  if (window.location.pathname === path) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [qvProduct, setQvProduct] = useState(null);
  const [shopCategory, setShopCategory] = useState('all');

  const route = useMemo(() => getRoute(pathname), [pathname]);
  const activeShopCategory = route.name === 'shop' ? route.category : shopCategory;

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  const openCart = () => { setWishlistOpen(false); setCartOpen(true); };
  const closeCart = () => setCartOpen(false);
  const openCheckout = () => { setCartOpen(false); setCheckoutOpen(true); };
  const closeCheckout = () => setCheckoutOpen(false);
  const backToCart = () => { setCheckoutOpen(false); setCartOpen(true); };

  const handleOrderPlaced = (orderId, total) => {
    setCheckoutOpen(false);
    setConfirm({ orderId, total });
  };

  const handleCollectionClick = (cat) => {
    setShopCategory(cat);
    navigateTo(`/shop/${CATEGORY_SLUGS[cat] || cat}`);
  };

  const handleCategoryChange = (cat) => {
    setShopCategory(cat);
    if (route.name === 'shop') {
      navigateTo(`/shop/${CATEGORY_SLUGS[cat] || cat}`);
    }
  };

  const shopView = (
    <Shop
      activeCategory={activeShopCategory}
      onCategoryChange={handleCategoryChange}
      onQuickView={setQvProduct}
      onAddedToCart={openCart}
    />
  );

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return (
          <>
            <Hero />
            <TrustStrip />
            <Collections onCategoryClick={handleCollectionClick} />
            {shopView}
            <CustomOrder />
            <Story />
            <Reviews />
            <Gallery />
            <Delivery />
            <Contact />
          </>
        );
      case 'collections':
        return <Collections onCategoryClick={handleCollectionClick} />;
      case 'shop':
        return shopView;
      case 'custom-order':
        return <CustomOrder />;
      case 'our-story':
        return <Story />;
      case 'reviews':
        return <Reviews />;
      case 'gallery':
        return <Gallery />;
      case 'delivery':
        return <Delivery />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <section className="max-w-[960px] mx-auto px-6 py-24">
            <p className="text-[12.5px] tracking-[.24em] uppercase text-ember font-semibold mb-3">
              Page not found
            </p>
            <h1 className="font-serif font-semibold text-clamp-h2 leading-[1.05] mb-5">
              This page does not exist.
            </h1>
            <a href="/" className="inline-flex bg-bark-500 text-wood-50 no-underline px-6 py-3 rounded-lg font-semibold">
              Back to home
            </a>
          </section>
        );
    }
  };

  return (
    <CartProvider>
      <WishlistProvider>
        <div className="min-h-screen">
          <AnnouncementBar />
          <Header
            onCartOpen={openCart}
            onWishlistOpen={() => { setCartOpen(false); setWishlistOpen(true); }}
            currentPath={pathname}
          />

          <main>{renderPage()}</main>

          <Footer />

          <CartDrawer open={cartOpen} onClose={closeCart} onCheckout={openCheckout} />
          <WishlistDrawer
            open={wishlistOpen}
            onClose={() => setWishlistOpen(false)}
            onAddedToCart={openCart}
          />

          <CheckoutModal
            open={checkoutOpen}
            onClose={closeCheckout}
            onBack={backToCart}
            onOrderPlaced={handleOrderPlaced}
          />

          {confirm && (
            <ConfirmModal
              orderId={confirm.orderId}
              total={confirm.total}
              onClose={() => setConfirm(null)}
            />
          )}

          {qvProduct && (
            <QuickViewModal
              product={qvProduct}
              onClose={() => setQvProduct(null)}
              onAdded={() => { setQvProduct(null); openCart(); }}
            />
          )}
        </div>
      </WishlistProvider>
    </CartProvider>
  );
}
