import { FormEvent, Fragment, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  MotionConfig as MotionProvider,
  useScroll,
  useTransform,
} from 'motion/react';
import { Code2, Play } from 'lucide-react';
import {
  ASSET_HERO,
  ASSET_LOGO,
  ASSET_STORY,
  formatRupiah,
  linkWhatsApp,
  MAPS_EMBED_URL,
  MAPS_LINK_URL,
  PageView,
  ProductCategory,
  ProductItem,
  PRODUK_LIST,
  TIKTOK_HANDLE,
  TIKTOK_URL,
  VALUES_LIST,
  WA_TAMPIL,
} from './data/berkatUsahaData';
import { MOTION_PRESETS, MotionConfig } from './types/motion';
import { ResilientImage } from './components/ResilientImage';
import { ProductCard } from './components/ProductCard';
import { MotionInspectorBadge } from './components/MotionInspectorBadge';
import { MotionDesignerDrawer } from './components/MotionDesignerDrawer';

interface CartEntry {
  id: number;
  qty: number;
}

const CART_STORAGE_KEY = 'berkatUsahaCart_v2';
const CATEGORIES: ProductCategory[] = ['semua', 'Camilan', 'Bumbu'];

export default function App() {
  const [motionConfig, setMotionConfig] = useState<MotionConfig>(() => ({
    ...MOTION_PRESETS.editorial.defaultConfig,
    showInspectorOverlay: false,
  }));
  const [replayKey, setReplayKey] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [page, setPage] = useState<PageView>('beranda');
  const [activeProductId, setActiveProductId] = useState<number>(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Katalog state (produk.php)
  const [filterCategory, setFilterCategory] = useState<ProductCategory>('semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Detail state (detail-produk.php)
  const [detailQty, setDetailQty] = useState(1);
  const [sliderIdx, setSliderIdx] = useState(0);

  // Cart state (keranjang.php & checkout.php)
  const [cart, setCart] = useState<CartEntry[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartEntry[]) : [];
    } catch {
      return [];
    }
  });
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  // Kontak form state (kontak.php)
  const [kontakForm, setKontakForm] = useState({ nama: '', produk: '', pesan: '' });
  const [kontakError, setKontakError] = useState(false);
  const [kontakWaUrl, setKontakWaUrl] = useState<string | null>(null);

  // Checkout form state (checkout.php)
  const [checkoutForm, setCheckoutForm] = useState({
    nama: '',
    alamat: '',
    catatan: '',
  });
  const [checkoutError, setCheckoutError] = useState(false);
  const [checkoutDoneUrl, setCheckoutDoneUrl] = useState<string | null>(null);

  const { scrollY } = useScroll();
  const heroParallaxY = useTransform(scrollY, [0, 620], ['0%', '8%']);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage failures
    }
  }, [cart]);

  const effectiveReduced = motionConfig.presetId === 'reduced';
  const activePreset = MOTION_PRESETS[motionConfig.presetId];
  const baseDuration = effectiveReduced ? 0.01 : 0.58 * motionConfig.durationMultiplier;
  const slideY = effectiveReduced ? 0 : motionConfig.slideDistance;
  const stagger = effectiveReduced ? 0 : motionConfig.staggerStep;
  const easeCurve = activePreset.cubicBezier;

  const totalCartItems = cart.reduce((acc, item) => acc + item.qty, 0);

  const navigateTo = (nextPage: PageView, productId?: number) => {
    if (productId !== undefined) {
      setActiveProductId(productId);
      setDetailQty(1);
      setSliderIdx(0);
    }
    setPage(nextPage);
    setMobileMenuOpen(false);
    setKontakWaUrl(null);
    setCheckoutDoneUrl(null);
    window.scrollTo({ top: 0, behavior: effectiveReduced ? 'auto' : 'smooth' });
  };

  const triggerReplay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setReplayKey((prev) => prev + 1);
  };

  const addToCart = (product: ProductItem, qty = 1) => {
    if (product.harga === null) return;
    setCart((prev) => {
      const existing = prev.find((c) => c.id === product.id);
      if (existing) {
        return prev.map((c) =>
          c.id === product.id ? { ...c, qty: Math.min(99, c.qty + qty) } : c
        );
      }
      return [...prev, { id: product.id, qty: Math.min(99, qty) }];
    });
    setToastProduct(product.nama);
    window.setTimeout(() => {
      setToastProduct((curr) => (curr === product.nama ? null : curr));
    }, 3500);
  };

  const updateCartQty = (id: number, qty: number) => {
    if (qty < 1) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.min(99, qty) } : item))
    );
  };

  const removeCartItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartLines = cart
    .map((entry) => {
      const product = PRODUK_LIST.find((p) => p.id === entry.id);
      if (!product || product.harga === null) return null;
      return {
        ...product,
        harga: product.harga,
        qty: entry.qty,
        subtotal: product.harga * entry.qty,
      };
    })
    .filter((item): item is ProductItem & { harga: number; qty: number; subtotal: number } => item !== null);

  const cartTotal = cartLines.reduce((sum, l) => sum + l.subtotal, 0);

  const filteredProducts = PRODUK_LIST.filter((p) => {
    const matchCategory = filterCategory === 'semua' || p.kategori === filterCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.nama.toLowerCase().includes(q) ||
      p.kategori.toLowerCase().includes(q) ||
      p.ringkas.toLowerCase().includes(q) ||
      p.deskripsi.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  const activeProduct = PRODUK_LIST.find((p) => p.id === activeProductId) ?? PRODUK_LIST[0];
  const activeIndex = PRODUK_LIST.findIndex((p) => p.id === activeProduct.id);
  const relatedProducts: ProductItem[] = [];
  for (let i = 1; i <= Math.min(3, PRODUK_LIST.length - 1); i++) {
    relatedProducts.push(PRODUK_LIST[(activeIndex + i) % PRODUK_LIST.length]);
  }

  const productSlides = [activeProduct.gambar, ...activeProduct.galeri];

  const handleKontakSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nama = kontakForm.nama.trim();
    const pesan = kontakForm.pesan.trim();
    if (!nama || !pesan) {
      setKontakError(true);
      setKontakWaUrl(null);
      return;
    }
    setKontakError(false);
    let teks = `Halo Berkat Usaha, saya ${nama}.`;
    if (kontakForm.produk) teks += `\nProduk yang diminati: ${kontakForm.produk}.`;
    teks += `\n\n${pesan}`;
    setKontakWaUrl(linkWhatsApp(teks));
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nama = checkoutForm.nama.trim();
    const alamat = checkoutForm.alamat.trim();
    const catatan = checkoutForm.catatan.trim();
    if (!nama || !alamat) {
      setCheckoutError(true);
      return;
    }
    setCheckoutError(false);

    let teks = 'Halo Berkat Usaha, saya ingin memesan:\n\n';
    cartLines.forEach((l, i) => {
      teks += `${i + 1}. ${l.nama} x${l.qty} = ${formatRupiah(l.subtotal)}\n`;
    });
    teks += `\nTotal: ${formatRupiah(cartTotal)}\n\nNama: ${nama}\nAlamat: ${alamat}`;
    if (catatan) teks += `\nCatatan: ${catatan}`;

    const url = linkWhatsApp(teks);
    setCart([]);
    setCheckoutDoneUrl(url);
  };

  const renderEmptyCart = () => (
    <motion.div
      initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: baseDuration * 0.9, ease: easeCurve }}
      className="empty-cart"
    >
      <motion.span
        initial={effectiveReduced ? false : { scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: baseDuration * 0.85, delay: stagger * 0.5, ease: easeCurve }}
        className="contact-icon big"
      >
        <i className="bi bi-bag" aria-hidden="true"></i>
      </motion.span>
      <h2>Keranjangmu masih kosong</h2>
      <p>Yuk, pilih camilan favoritmu dulu.</p>
      <motion.button
        type="button"
        whileHover={effectiveReduced ? undefined : { y: -2 }}
        whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
        className="bu-btn btn-primary-custom"
        onClick={() => navigateTo('produk')}
      >
        Lihat Produk <span>→</span>
      </motion.button>
    </motion.div>
  );

  return (
    <MotionProvider reducedMotion="never">
      <div className="min-h-screen flex flex-col">
      {/* Header matching includes/navbar.php */}
      <header className="site-header">
        <div className="bu-container nav-container">
          <motion.button
            type="button"
            className="brand"
            whileHover={effectiveReduced ? undefined : { scale: 1.05, rotate: -2 }}
            whileTap={effectiveReduced ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.22, ease: easeCurve }}
            onClick={() => navigateTo('beranda')}
            aria-label="Beranda Berkat Usaha"
          >
            <img className="brand-logo" src={ASSET_LOGO} alt="Logo Berkat Usaha" />
          </motion.button>

          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Buka navigasi"
            aria-expanded={mobileMenuOpen}
          >
            <i className={mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'} aria-hidden="true"></i>
          </button>

          <nav className={`main-nav ${mobileMenuOpen ? 'show' : ''}`} aria-label="Navigasi utama">
            <button
              type="button"
              className={page === 'beranda' ? 'active' : ''}
              onClick={() => navigateTo('beranda')}
            >
              Beranda
              {page === 'beranda' && (
                <motion.span
                  layoutId={effectiveReduced ? undefined : 'nav-active-bar'}
                  className="nav-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
            <button
              type="button"
              className={page === 'produk' || page === 'detail' ? 'active' : ''}
              onClick={() => navigateTo('produk')}
            >
              Produk
              {(page === 'produk' || page === 'detail') && (
                <motion.span
                  layoutId={effectiveReduced ? undefined : 'nav-active-bar'}
                  className="nav-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
            <button
              type="button"
              className={page === 'tentang' ? 'active' : ''}
              onClick={() => navigateTo('tentang')}
            >
              Tentang Kami
              {page === 'tentang' && (
                <motion.span
                  layoutId={effectiveReduced ? undefined : 'nav-active-bar'}
                  className="nav-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
            <button
              type="button"
              className={page === 'kontak' ? 'active' : ''}
              onClick={() => navigateTo('kontak')}
            >
              Kontak
              {page === 'kontak' && (
                <motion.span
                  layoutId={effectiveReduced ? undefined : 'nav-active-bar'}
                  className="nav-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          </nav>

          <motion.button
            type="button"
            whileHover={effectiveReduced ? undefined : { y: -1 }}
            whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
            className="nav-cart"
            onClick={() => navigateTo('keranjang')}
            aria-label="Keranjang belanja"
          >
            <i className="bi bi-bag" aria-hidden="true"></i>
            <span>Keranjang</span>
            <motion.b
              key={totalCartItems}
              initial={effectiveReduced ? false : { scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              id="cartCount"
            >
              {totalCartItems}
            </motion.b>
          </motion.button>
        </div>
      </header>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* BERANDA (index.php) */}
          {page === 'beranda' && (
            <motion.div
              key={`beranda-${replayKey}`}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: effectiveReduced ? 0.01 : 0.14 } }}
            >
              <section className="hero">
                <div className="bu-container hero-grid">
                  <div className="hero-copy">
                    <MotionInspectorBadge
                      visible={motionConfig.showInspectorOverlay}
                      label="Hero Stagger Sequence"
                      timing={`${Math.round(baseDuration * 1000)}ms · step ${Math.round(stagger * 1000)}ms`}
                    />

                    <motion.span
                      initial={{ opacity: 0, y: slideY * 0.6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: baseDuration * 0.85, ease: easeCurve }}
                      className="eyebrow"
                    >
                      <motion.span
                        className="eyebrow-dot"
                        animate={
                          effectiveReduced
                            ? undefined
                            : { scale: [1, 1.35, 1], opacity: [0.75, 1, 0.75] }
                        }
                        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      />{' '}
                      Cita rasa khas Minangkabau
                    </motion.span>

                    <motion.h1
                      initial={effectiveReduced ? false : { opacity: 0.99 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: baseDuration, ease: easeCurve }}
                    >
                      <span className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em] pr-[0.06em]">
                        <motion.span
                          className="inline-block"
                          initial={
                            effectiveReduced
                              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                              : { opacity: 0, y: '105%', filter: 'blur(6px)' }
                          }
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          transition={{
                            duration: effectiveReduced ? 0.01 : Math.max(0.55, baseDuration * 0.95),
                            delay: effectiveReduced ? 0 : stagger,
                            ease: easeCurve,
                          }}
                        >
                          Rasa Tradisi,
                        </motion.span>
                      </span>
                      <br />
                      <span className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em] pr-[0.08em]">
                        <motion.span
                          className="inline-block"
                          initial={
                            effectiveReduced
                              ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
                              : { opacity: 0, y: '110%', scale: 0.95, filter: 'blur(6px)' }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                          transition={{
                            duration: effectiveReduced ? 0.01 : Math.max(0.6, baseDuration),
                            delay: effectiveReduced ? 0 : stagger + 0.14,
                            ease: easeCurve,
                          }}
                        >
                          <motion.em
                            className="relative inline-block cursor-default"
                            whileHover={effectiveReduced ? undefined : { y: -2, scale: 1.02 }}
                            transition={{ duration: 0.25, ease: easeCurve }}
                          >
                            Kelezatan
                            <motion.span
                              aria-hidden="true"
                              className="pointer-events-none absolute left-0 right-0 bottom-[0.04em] h-[3px] rounded-full bg-[#d99a45] origin-left"
                              initial={{ scaleX: effectiveReduced ? 1 : 0, opacity: effectiveReduced ? 0.85 : 0 }}
                              animate={
                                effectiveReduced
                                  ? { scaleX: 1, opacity: 0.85 }
                                  : { scaleX: 1, opacity: [0, 0.95, 0.6, 0.95] }
                              }
                              transition={{
                                scaleX: {
                                  duration: effectiveReduced ? 0.01 : 0.65,
                                  delay: effectiveReduced ? 0 : stagger + 0.42,
                                  ease: easeCurve,
                                },
                                opacity: effectiveReduced
                                  ? { duration: 0.01 }
                                  : {
                                      duration: 3.4,
                                      delay: stagger + 0.42,
                                      repeat: Infinity,
                                      repeatType: 'mirror',
                                      ease: 'easeInOut',
                                    },
                              }}
                            />
                          </motion.em>
                        </motion.span>
                      </span>{' '}
                      <span className="inline-block overflow-hidden align-bottom pb-[0.16em] -mb-[0.16em] pr-[0.06em]">
                        <motion.span
                          className="inline-block"
                          initial={
                            effectiveReduced
                              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                              : { opacity: 0, y: '105%', filter: 'blur(6px)' }
                          }
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          transition={{
                            duration: effectiveReduced ? 0.01 : Math.max(0.55, baseDuration * 0.95),
                            delay: effectiveReduced ? 0 : stagger + 0.24,
                            ease: easeCurve,
                          }}
                        >
                          Sepanjang Masa.
                        </motion.span>
                      </span>
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: slideY }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: baseDuration, delay: stagger * 2, ease: easeCurve }}
                      className="hero-description"
                    >
                      Temukan aneka camilan dan olahan khas Minang yang cocok menemani hari maupun
                      menjadi buah tangan untuk orang tersayang.
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, y: slideY * 0.8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: baseDuration, delay: stagger * 3, ease: easeCurve }}
                      className="hero-actions"
                    >
                      <motion.a
                        whileHover={effectiveReduced ? undefined : { y: -2 }}
                        whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                        className="bu-btn btn-primary-custom"
                        href="#produk"
                      >
                        Yuk beli sekarang <span aria-hidden="true">↗</span>
                      </motion.a>
                      <motion.button
                        type="button"
                        whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                        className="text-link"
                        onClick={() => navigateTo('tentang')}
                      >
                        Cerita kami <span aria-hidden="true">→</span>
                      </motion.button>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: slideY * 0.5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: baseDuration, delay: stagger * 4, ease: easeCurve }}
                      className="hero-note"
                    >
                      <motion.span
                        className="note-line origin-left"
                        initial={effectiveReduced ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: baseDuration * 0.9, delay: stagger * 4.5, ease: easeCurve }}
                      />{' '}
                      Dibuat dengan semangat tradisi dan kekeluargaan
                    </motion.div>
                  </div>

                  <div className="hero-visual">
                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: effectiveReduced ? 1 : 0.95,
                        rotate: effectiveReduced ? 2 : 0,
                      }}
                      animate={{ opacity: 1, scale: 1, rotate: 2 }}
                      whileHover={effectiveReduced ? undefined : { rotate: 0.6, scale: 1.012 }}
                      transition={{
                        duration: baseDuration * 1.15,
                        delay: stagger * 1.5,
                        ease: easeCurve,
                      }}
                      className="hero-image-frame"
                    >
                      <div className="hero-photo">
                        <motion.div
                          style={
                            motionConfig.parallaxEnabled && !effectiveReduced
                              ? { y: heroParallaxY }
                              : undefined
                          }
                        >
                          <ResilientImage
                            src={ASSET_HERO}
                            alt="Aneka produk Berkat Usaha: serundeng kerupuk kulit, kerupuk ubi kentang, bumbu kelapa sangrai, potato kelapa sangrai, dan rakik maco"
                            fallbackTitle="Aneka Produk Berkat Usaha"
                          />
                        </motion.div>
                      </div>
                      <motion.div
                        initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration * 0.85, delay: stagger * 3, ease: easeCurve }}
                        className="image-caption"
                      >
                        <span>01 /</span> Camilan khas pilihan
                      </motion.div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, scale: effectiveReduced ? 1 : 0.8, rotate: 10 }}
                      animate={
                        motionConfig.stampFloatEnabled && !effectiveReduced
                          ? { opacity: 1, scale: 1, y: [0, -6, 0], rotate: [10, 12, 10] }
                          : { opacity: 1, scale: 1, y: 0, rotate: 10 }
                      }
                      transition={
                        motionConfig.stampFloatEnabled && !effectiveReduced
                          ? {
                              opacity: { duration: baseDuration, delay: stagger * 3 },
                              scale: { duration: baseDuration, delay: stagger * 3, ease: easeCurve },
                              y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                              rotate: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                            }
                          : { duration: baseDuration }
                      }
                      className="floating-stamp"
                    >
                      <span>RASA</span>
                      <strong>ASLI</strong>
                      <span>MINANG</span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: baseDuration, delay: stagger * 4 }}
                      className="hero-small-text"
                    >
                      Dari keluarga,
                      <br />
                      untuk semua.
                    </motion.div>
                  </div>
                </div>

                <motion.div
                  initial={{ scaleX: effectiveReduced ? 1 : 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: baseDuration * 1.2, delay: stagger * 2, ease: easeCurve }}
                  className="hero-bottom-line"
                />
              </section>

              <section className="trust-strip">
                <div className="bu-container trust-inner">
                  {['OLEH-OLEH KHAS MINANG', 'RASA YANG AKRAB', 'HANGAT DARI USAHA KELUARGA'].map(
                    (label, idx) => (
                      <Fragment key={label}>
                        <motion.span
                          initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.08 }}
                          transition={{
                            duration: baseDuration * 0.7,
                            delay: idx * stagger * 0.85,
                            ease: easeCurve,
                          }}
                        >
                          {label}
                        </motion.span>
                        {idx < 2 && (
                          <motion.i
                            initial={effectiveReduced ? false : { scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, amount: 0.08 }}
                            transition={{
                              duration: baseDuration * 0.5,
                              delay: idx * stagger * 0.85 + 0.06,
                              ease: easeCurve,
                            }}
                          />
                        )}
                      </Fragment>
                    )
                  )}
                </div>
              </section>

              <section className="bu-section products-section" id="produk">
                <div className="bu-container">
                  <motion.div
                    initial={{ opacity: 0, y: slideY * 0.7 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="section-heading"
                  >
                    <div>
                      <MotionInspectorBadge
                        visible={motionConfig.showInspectorOverlay}
                        label="Product Grid Stagger"
                        timing={`stagger ${Math.round(stagger * 1000)}ms · hover ${motionConfig.hoverStyle}`}
                      />
                      <span className="section-kicker">PILIHAN BERKAT USAHA</span>
                      <h2>
                        Favorit untuk <em>dinikmati.</em>
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="text-link desktop-link"
                      onClick={() => navigateTo('produk')}
                    >
                      Lihat semua produk <span>→</span>
                    </button>
                  </motion.div>

                  <div className="product-grid centered">
                    {PRODUK_LIST.map((p, idx) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        index={idx}
                        baseDuration={baseDuration}
                        slideY={slideY}
                        stagger={stagger}
                        easeCurve={easeCurve}
                        hoverStyle={motionConfig.hoverStyle}
                        effectiveReduced={effectiveReduced}
                        onOpenDetail={(id) => navigateTo('detail', id)}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    className="text-link mobile-link"
                    onClick={() => navigateTo('produk')}
                  >
                    Lihat semua produk <span>→</span>
                  </button>
                </div>
              </section>

              <section className="story-section">
                <div className="bu-container story-grid">
                  <motion.div
                    initial={{ opacity: 0, y: slideY }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="story-photo-art"
                  >
                    <MotionInspectorBadge
                      visible={motionConfig.showInspectorOverlay}
                      label="Story Reveal"
                      timing={`${Math.round(baseDuration * 1000)}ms · ${activePreset.label}`}
                    />
                    <div className="story-photo-frame">
                      <ResilientImage
                        src={ASSET_STORY}
                        alt="Foto keluarga Berkat Usaha"
                        fallbackTitle="Cerita Keluarga Berkat Usaha"
                      />
                    </div>
                    <motion.span
                      initial={{ opacity: 0, x: effectiveReduced ? 0 : 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{ duration: baseDuration * 0.9, delay: stagger * 2, ease: easeCurve }}
                      className="story-caption"
                    >
                      TUMBUH DARI CERITA KELUARGA
                    </motion.span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: slideY }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                    className="story-copy"
                  >
                    <span className="section-kicker">CERITA KAMI</span>
                    <h2>
                      Berawal dari keluarga,
                      <br />
                      bertumbuh dengan <em>rasa.</em>
                    </h2>
                    <p>
                      Berkat Usaha berawal dari usaha keluarga yang terus dijaga dan dikembangkan.
                      Kini, kami menghadirkan berbagai produk olahan dengan inspirasi cita rasa
                      khas Minangkabau.
                    </p>
                    <p>
                      Kami percaya, makanan bukan hanya soal rasa, tetapi juga tentang cerita,
                      kebersamaan, dan tradisi yang ingin dibagikan.
                    </p>
                    <button
                      type="button"
                      className="bu-btn btn-outline-custom"
                      onClick={() => navigateTo('tentang')}
                    >
                      Kenali Berkat Usaha <span>→</span>
                    </button>
                  </motion.div>
                </div>
              </section>

              <section className="values-section">
                <div className="bu-container">
                  <motion.div
                    initial={{ opacity: 0, y: slideY * 0.6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="center-heading"
                  >
                    <span className="section-kicker">MENGAPA BERKAT USAHA?</span>
                    <h2>
                      Tradisi yang dekat
                      <br />
                      dengan <em>kehidupan.</em>
                    </h2>
                  </motion.div>

                  <div className="values-grid">
                    {VALUES_LIST.map((val, idx) => (
                      <motion.div
                        key={val.id}
                        initial={{ opacity: 0, y: slideY }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.08 }}
                        transition={{
                          duration: baseDuration,
                          delay: idx * stagger,
                          ease: easeCurve,
                        }}
                        whileHover={
                          effectiveReduced
                            ? undefined
                            : { y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }
                        }
                        className="value-item"
                      >
                        <motion.span
                          initial={effectiveReduced ? false : { scale: 0.65, rotate: -10, opacity: 0 }}
                          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.08 }}
                          transition={{
                            duration: baseDuration * 0.85,
                            delay: idx * stagger + 0.08,
                            ease: easeCurve,
                          }}
                          className="value-icon"
                        >
                          {val.symbol}
                        </motion.span>
                        <h3>{val.title}</h3>
                        <p>{val.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="cta-section">
                <motion.div
                  initial={{ opacity: 0, y: slideY * 0.7 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: baseDuration, ease: easeCurve }}
                  className="bu-container cta-inner"
                >
                  <motion.div
                    initial={effectiveReduced ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration * 0.9, ease: easeCurve }}
                  >
                    <span className="section-kicker">ADA YANG INGIN DITANYAKAN?</span>
                    <h2>
                      Yuk, temukan camilan
                      <br />
                      favoritmu.
                    </h2>
                  </motion.div>

                  <motion.div
                    initial={effectiveReduced ? false : { opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration * 0.95, delay: stagger, ease: easeCurve }}
                    className="cta-map"
                  >
                    <iframe
                      src={MAPS_EMBED_URL}
                      title="Lokasi Berkat Usaha di Google Maps"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                    <a
                      className="text-link"
                      href={MAPS_LINK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buka di Google Maps <span aria-hidden="true">↗</span>
                    </a>
                  </motion.div>

                  <motion.button
                    type="button"
                    whileHover={effectiveReduced ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                    className="bu-btn btn-light-custom"
                    onClick={() => navigateTo('kontak')}
                  >
                    Hubungi Berkat Usaha <span>↗</span>
                  </motion.button>
                </motion.div>
              </section>
            </motion.div>
          )}

          {/* PRODUK (produk.php) */}
          {page === 'produk' && (
            <motion.div
              key={`produk-${replayKey}`}
              initial={{ opacity: 0, y: slideY * 0.5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: effectiveReduced ? 0.01 : 0.28, ease: easeCurve }}
            >
              <section className="page-hero">
                <div className="bu-container">
                  <motion.nav
                    initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                    className="breadcrumb"
                    aria-label="Breadcrumb"
                  >
                    <button type="button" onClick={() => navigateTo('beranda')}>
                      Beranda
                    </button>
                    <span>/</span>
                    <span>Produk</span>
                  </motion.nav>
                  <motion.span
                    initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.8, delay: stagger * 0.5, ease: easeCurve }}
                    className="section-kicker inline-block"
                  >
                    KATALOG PRODUK
                  </motion.span>
                  <motion.h1
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                  >
                    Pilihan camilan &amp; <em>olahan khas Minang.</em>
                  </motion.h1>
                  <motion.p
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger * 2, ease: easeCurve }}
                  >
                    Pilih produk favoritmu. Untuk pemesanan, hubungi kami lewat WhatsApp.
                  </motion.p>
                </div>
              </section>

              <section className="bu-section catalog-section">
                <div className="bu-container">
                  <motion.div
                    initial={effectiveReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.85, delay: stagger * 2.5, ease: easeCurve }}
                    className="catalog-toolbar"
                  >
                    <div className="filter-tabs" role="tablist" aria-label="Filter kategori">
                      {CATEGORIES.map((k) => (
                        <motion.button
                          key={k}
                          type="button"
                          whileTap={effectiveReduced ? undefined : { scale: 0.96 }}
                          className={`filter-btn ${filterCategory === k ? 'active' : ''}`}
                          onClick={() => setFilterCategory(k)}
                        >
                          {k === 'semua' ? 'Semua' : k}
                        </motion.button>
                      ))}
                    </div>

                    <label className="search-box">
                      <i className="bi bi-search" aria-hidden="true"></i>
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari produk..."
                        aria-label="Cari produk"
                      />
                    </label>
                  </motion.div>

                  {filteredProducts.length === 0 ? (
                    <motion.p
                      initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                      className="empty-state"
                    >
                      Produk yang kamu cari belum ditemukan. Coba kata kunci lain ya.
                    </motion.p>
                  ) : (
                    <motion.div layout={!effectiveReduced} className="product-grid">
                      <AnimatePresence mode="popLayout">
                        {filteredProducts.map((p, idx) => (
                          <ProductCard
                            key={p.id}
                            product={p}
                            index={idx}
                            baseDuration={baseDuration}
                            slideY={slideY}
                            stagger={stagger}
                            easeCurve={easeCurve}
                            hoverStyle={motionConfig.hoverStyle}
                            effectiveReduced={effectiveReduced}
                            onOpenDetail={(id) => navigateTo('detail', id)}
                          />
                        ))}
                      </AnimatePresence>
                    </motion.div>
                  )}
                </div>
              </section>

              <section className="cta-section">
                <motion.div
                  initial={{ opacity: 0, y: slideY * 0.7 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: baseDuration, ease: easeCurve }}
                  className="bu-container cta-inner"
                >
                  <div>
                    <span className="section-kicker">BUTUH BANTUAN MEMILIH?</span>
                    <h2>
                      Tanya langsung,
                      <br />
                      kami senang membantu.
                    </h2>
                  </div>
                  <motion.a
                    whileHover={effectiveReduced ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                    className="bu-btn btn-light-custom"
                    href={linkWhatsApp('Halo Berkat Usaha, saya ingin bertanya tentang produk.')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat WhatsApp <span aria-hidden="true">↗</span>
                  </motion.a>
                </motion.div>
              </section>
            </motion.div>
          )}

          {/* DETAIL PRODUK (detail-produk.php) */}
          {page === 'detail' && (
            <motion.div
              key={`detail-${activeProduct.id}-${replayKey}`}
              initial={{ opacity: 0, y: slideY * 0.5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: effectiveReduced ? 0.01 : 0.28, ease: easeCurve }}
            >
              <section className="bu-section detail-section">
                <div className="bu-container">
                  <motion.nav
                    initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                    className="breadcrumb"
                    aria-label="Breadcrumb"
                  >
                    <button type="button" onClick={() => navigateTo('beranda')}>
                      Beranda
                    </button>
                    <span>/</span>
                    <button type="button" onClick={() => navigateTo('produk')}>
                      Produk
                    </button>
                    <span>/</span>
                    <span>{activeProduct.nama}</span>
                  </motion.nav>

                  <div className="detail-grid">
                    <motion.div
                      initial={effectiveReduced ? false : { opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: baseDuration, ease: easeCurve }}
                      className="product-art detail-art"
                    >
                      <span className="product-tag">{activeProduct.kategori}</span>

                      <div className="slider">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={`${activeProduct.id}-${sliderIdx}`}
                            initial={{ opacity: 0, x: effectiveReduced ? 0 : 18 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: effectiveReduced ? 0 : -18 }}
                            transition={{ duration: effectiveReduced ? 0.01 : 0.24, ease: easeCurve }}
                            className="w-full h-full"
                          >
                            <ResilientImage
                              src={productSlides[sliderIdx] ?? activeProduct.gambar}
                              alt={`Foto ${sliderIdx + 1} ${activeProduct.nama}`}
                              fallbackTitle={activeProduct.nama}
                              className="w-full h-full"
                            />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      {productSlides.length > 1 && (
                        <>
                          <button
                            type="button"
                            className="slider-btn slider-prev"
                            aria-label="Foto sebelumnya"
                            onClick={() =>
                              setSliderIdx(
                                (i) => (i - 1 + productSlides.length) % productSlides.length
                              )
                            }
                          >
                            ‹
                          </button>
                          <button
                            type="button"
                            className="slider-btn slider-next"
                            aria-label="Foto berikutnya"
                            onClick={() => setSliderIdx((i) => (i + 1) % productSlides.length)}
                          >
                            ›
                          </button>
                          <div className="slider-dots">
                            {productSlides.map((_, n) => (
                              <button
                                key={n}
                                type="button"
                                className={n === sliderIdx ? 'aktif' : ''}
                                aria-label={`Lihat foto ${n + 1}`}
                                onClick={() => setSliderIdx(n)}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </motion.div>

                    <div className="detail-copy">
                      <motion.span
                        initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration * 0.75, delay: stagger * 0.5, ease: easeCurve }}
                        className="section-kicker inline-block"
                      >
                        {activeProduct.kategori.toUpperCase()}
                      </motion.span>
                      <motion.h1
                        initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.75 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                      >
                        {activeProduct.nama}
                      </motion.h1>
                      <motion.div
                        initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration * 0.9, delay: stagger * 1.5, ease: easeCurve }}
                        className="detail-price"
                      >
                        {formatRupiah(activeProduct.harga)}
                      </motion.div>
                      <motion.p
                        initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration, delay: stagger * 2, ease: easeCurve }}
                        className="detail-desc"
                      >
                        {activeProduct.deskripsi}
                      </motion.p>
                      <div className="detail-tags">
                        {['Gurih', 'Renyah', 'Alami'].map((tag, idx) => (
                          <motion.span
                            key={tag}
                            initial={effectiveReduced ? false : { opacity: 0, scale: 0.85, y: 8 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{
                              duration: baseDuration * 0.7,
                              delay: stagger * 2.5 + idx * 0.06,
                              ease: easeCurve,
                            }}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>

                      {activeProduct.harga !== null && (
                        <motion.div
                          initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: baseDuration, delay: stagger * 3, ease: easeCurve }}
                          className="qty-row"
                        >
                          <div className="qty-control">
                            <button
                              type="button"
                              aria-label="Kurangi jumlah"
                              onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                            >
                              −
                            </button>
                            <input
                              type="number"
                              value={detailQty}
                              min={1}
                              max={99}
                              aria-label="Jumlah"
                              onChange={(e) =>
                                setDetailQty(
                                  Math.max(1, Math.min(99, parseInt(e.target.value, 10) || 1))
                                )
                              }
                            />
                            <button
                              type="button"
                              aria-label="Tambah jumlah"
                              onClick={() => setDetailQty((q) => Math.min(99, q + 1))}
                            >
                              +
                            </button>
                          </div>

                          <motion.button
                            whileHover={effectiveReduced ? undefined : { y: -2 }}
                            whileTap={effectiveReduced ? undefined : { scale: 0.96 }}
                            className="bu-btn btn-primary-custom"
                            type="button"
                            onClick={() => addToCart(activeProduct, detailQty)}
                          >
                            <i className="bi bi-bag-plus" aria-hidden="true"></i> Tambah ke Keranjang
                          </motion.button>
                        </motion.div>
                      )}

                      <motion.div
                        initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration, delay: stagger * 3.5, ease: easeCurve }}
                        className="detail-actions"
                      >
                        <motion.a
                          whileHover={effectiveReduced ? undefined : { y: -2 }}
                          whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                          className={`bu-btn ${
                            activeProduct.harga === null ? 'btn-primary-custom' : 'btn-outline-custom'
                          }`}
                          href={linkWhatsApp(
                            `Halo Berkat Usaha, saya ingin ${
                              activeProduct.harga === null
                                ? 'menanyakan harga dan ketersediaan '
                                : 'bertanya tentang '
                            }${activeProduct.nama}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className="bi bi-whatsapp" aria-hidden="true"></i>{' '}
                          {activeProduct.harga === null
                            ? 'Tanya Harga via WhatsApp'
                            : 'Tanya via WhatsApp'}
                        </motion.a>
                        <button
                          type="button"
                          className="text-link"
                          onClick={() => navigateTo('produk')}
                        >
                          ← Kembali ke katalog
                        </button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="bu-section related-section">
                <div className="bu-container">
                  <motion.div
                    initial={{ opacity: 0, y: slideY * 0.6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="section-heading"
                  >
                    <div>
                      <span className="section-kicker">PRODUK LAINNYA</span>
                      <h2>
                        Mungkin kamu <em>suka.</em>
                      </h2>
                    </div>
                  </motion.div>
                  <div className="product-grid">
                    {relatedProducts.map((t, idx) => (
                      <ProductCard
                        key={t.id}
                        product={t}
                        index={idx}
                        baseDuration={baseDuration}
                        slideY={slideY}
                        stagger={stagger}
                        easeCurve={easeCurve}
                        hoverStyle={motionConfig.hoverStyle}
                        effectiveReduced={effectiveReduced}
                        onOpenDetail={(id) => navigateTo('detail', id)}
                      />
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* TENTANG KAMI (tentang.php) */}
          {page === 'tentang' && (
            <motion.div
              key={`tentang-${replayKey}`}
              initial={{ opacity: 0, y: slideY * 0.5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: effectiveReduced ? 0.01 : 0.28, ease: easeCurve }}
            >
              <section className="page-hero">
                <div className="bu-container">
                  <motion.nav
                    initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                    className="breadcrumb"
                    aria-label="Breadcrumb"
                  >
                    <button type="button" onClick={() => navigateTo('beranda')}>
                      Beranda
                    </button>
                    <span>/</span>
                    <span>Tentang Kami</span>
                  </motion.nav>
                  <motion.span
                    initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.8, delay: stagger * 0.5, ease: easeCurve }}
                    className="section-kicker inline-block"
                  >
                    TENTANG KAMI
                  </motion.span>
                  <motion.h1
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                  >
                    Berawal dari keluarga,
                    <br />
                    bertumbuh dengan <em>rasa.</em>
                  </motion.h1>
                  <motion.p
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger * 2, ease: easeCurve }}
                  >
                    Kenali cerita di balik camilan dan olahan khas Minangkabau dari Berkat Usaha.
                  </motion.p>
                </div>
              </section>

              <section className="bu-section about-story">
                <div className="bu-container story-grid">
                  <motion.div
                    initial={{ opacity: 0, y: slideY }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="story-photo-art"
                  >
                    <div className="story-photo-frame">
                      <ResilientImage
                        src={ASSET_STORY}
                        alt="Foto keluarga Berkat Usaha"
                        fallbackTitle="Foto Keluarga Berkat Usaha"
                      />
                    </div>
                    <motion.span
                      initial={effectiveReduced ? false : { opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{ duration: baseDuration * 0.9, delay: stagger * 2, ease: easeCurve }}
                      className="story-caption"
                    >
                      TUMBUH DARI CERITA KELUARGA
                    </motion.span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: slideY }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                    className="story-copy"
                  >
                    <span className="section-kicker">CERITA KAMI</span>
                    <h2>
                      Usaha keluarga yang <em>terus dijaga.</em>
                    </h2>
                    <p>
                      Berkat Usaha berawal dari usaha keluarga yang terus dijaga dan dikembangkan.
                      Kini, kami menghadirkan berbagai produk olahan dengan inspirasi cita rasa
                      khas Minangkabau dari Padang, Sumatera Barat.
                    </p>
                    <p>
                      Kami percaya, makanan bukan hanya soal rasa, tetapi juga tentang cerita,
                      kebersamaan, dan tradisi yang ingin dibagikan.
                    </p>
                  </motion.div>
                </div>
              </section>

              <section className="mission-section">
                <motion.div
                  initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: baseDuration, ease: easeCurve }}
                  className="bu-container mission-inner"
                >
                  <span className="section-kicker">SEMANGAT KAMI</span>
                  <motion.blockquote
                    initial={effectiveReduced ? false : { opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration * 1.05, delay: stagger, ease: easeCurve }}
                  >
                    Menghadirkan camilan dan olahan khas Minangkabau untuk menemani momen
                    kebersamaan.
                  </motion.blockquote>
                </motion.div>
              </section>

              <section className="values-section">
                <div className="bu-container">
                  <motion.div
                    initial={{ opacity: 0, y: slideY * 0.6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="center-heading"
                  >
                    <span className="section-kicker">YANG KAMI PEGANG</span>
                    <h2>
                      Tradisi yang dekat
                      <br />
                      dengan <em>kehidupan.</em>
                    </h2>
                  </motion.div>
                  <div className="values-grid">
                    {VALUES_LIST.map((val, idx) => (
                      <motion.div
                        key={val.id}
                        initial={{ opacity: 0, y: slideY }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.08 }}
                        transition={{ duration: baseDuration, delay: idx * stagger, ease: easeCurve }}
                        whileHover={
                          effectiveReduced
                            ? undefined
                            : { y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }
                        }
                        className="value-item"
                      >
                        <motion.span
                          initial={effectiveReduced ? false : { scale: 0.65, rotate: -10, opacity: 0 }}
                          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                          viewport={{ once: true, amount: 0.08 }}
                          transition={{
                            duration: baseDuration * 0.85,
                            delay: idx * stagger + 0.08,
                            ease: easeCurve,
                          }}
                          className="value-icon"
                        >
                          {val.symbol}
                        </motion.span>
                        <h3>{val.title}</h3>
                        <p>{val.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="bu-section about-products">
                <div className="bu-container">
                  <motion.div
                    initial={{ opacity: 0, y: slideY * 0.6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, ease: easeCurve }}
                    className="section-heading"
                  >
                    <div>
                      <span className="section-kicker">PRODUK KAMI</span>
                      <h2>
                        Yang kami <em>hadirkan.</em>
                      </h2>
                    </div>
                    <button
                      type="button"
                      className="text-link desktop-link"
                      onClick={() => navigateTo('produk')}
                    >
                      Lihat semua produk <span>→</span>
                    </button>
                  </motion.div>
                  <div className="product-grid centered">
                    {PRODUK_LIST.map((p, idx) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        index={idx}
                        baseDuration={baseDuration}
                        slideY={slideY}
                        stagger={stagger}
                        easeCurve={easeCurve}
                        hoverStyle={motionConfig.hoverStyle}
                        effectiveReduced={effectiveReduced}
                        onOpenDetail={(id) => navigateTo('detail', id)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="text-link mobile-link"
                    onClick={() => navigateTo('produk')}
                  >
                    Lihat semua produk <span>→</span>
                  </button>
                </div>
              </section>

              <section className="cta-section">
                <motion.div
                  initial={{ opacity: 0, y: slideY * 0.7 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: baseDuration, ease: easeCurve }}
                  className="bu-container cta-inner"
                >
                  <div>
                    <span className="section-kicker">INGIN KENAL LEBIH DEKAT?</span>
                    <h2>
                      Sapa kami,
                      <br />
                      dengan senang hati.
                    </h2>
                  </div>
                  <motion.a
                    whileHover={effectiveReduced ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                    className="bu-btn btn-light-custom"
                    href={linkWhatsApp(
                      'Halo Berkat Usaha, saya ingin tahu lebih banyak tentang usaha kalian.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat WhatsApp <span aria-hidden="true">↗</span>
                  </motion.a>
                </motion.div>
              </section>
            </motion.div>
          )}

          {/* KONTAK (kontak.php) */}
          {page === 'kontak' && (
            <motion.div
              key={`kontak-${replayKey}`}
              initial={{ opacity: 0, y: slideY * 0.5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: effectiveReduced ? 0.01 : 0.28, ease: easeCurve }}
            >
              <section className="page-hero">
                <div className="bu-container">
                  <motion.nav
                    initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                    className="breadcrumb"
                    aria-label="Breadcrumb"
                  >
                    <button type="button" onClick={() => navigateTo('beranda')}>
                      Beranda
                    </button>
                    <span>/</span>
                    <span>Kontak</span>
                  </motion.nav>
                  <motion.span
                    initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.8, delay: stagger * 0.5, ease: easeCurve }}
                    className="section-kicker inline-block"
                  >
                    HUBUNGI KAMI
                  </motion.span>
                  <motion.h1
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                  >
                    Ada yang ingin <em>ditanyakan?</em>
                  </motion.h1>
                  <motion.p
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger * 2, ease: easeCurve }}
                  >
                    Tanya produk, harga, atau pemesanan. Kami senang membantu lewat WhatsApp.
                  </motion.p>
                </div>
              </section>

              <section className="bu-section contact-section">
                <div className="bu-container contact-grid">
                  <div className="contact-info">
                    <motion.div
                      initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      transition={{ duration: baseDuration, ease: easeCurve }}
                    >
                      <span className="section-kicker">INFORMASI KONTAK</span>
                      <h2>
                        Sapa <em>kami.</em>
                      </h2>
                    </motion.div>

                    <motion.div
                      initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      whileHover={effectiveReduced ? undefined : { x: 4 }}
                      transition={{ duration: baseDuration, delay: stagger * 0.5, ease: easeCurve }}
                      className="contact-card"
                    >
                      <span className="contact-icon">
                        <i className="bi bi-whatsapp" aria-hidden="true"></i>
                      </span>
                      <div>
                        <h3>WhatsApp</h3>
                        <p>{WA_TAMPIL}</p>
                        <a
                          className="text-link"
                          href={linkWhatsApp('Halo Berkat Usaha, saya ingin bertanya.')}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Chat sekarang <span>↗</span>
                        </a>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      whileHover={effectiveReduced ? undefined : { x: 4 }}
                      transition={{ duration: baseDuration, delay: stagger * 1.2, ease: easeCurve }}
                      className="contact-card"
                    >
                      <span className="contact-icon">
                        <i className="bi bi-geo-alt" aria-hidden="true"></i>
                      </span>
                      <div>
                        <h3>Lokasi</h3>
                        <p>Padang, Sumatera Barat</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.08 }}
                      whileHover={effectiveReduced ? undefined : { x: 4 }}
                      transition={{ duration: baseDuration, delay: stagger * 1.9, ease: easeCurve }}
                      className="contact-card"
                    >
                      <span className="contact-icon">
                        <i className="bi bi-tiktok" aria-hidden="true"></i>
                      </span>
                      <div>
                        <h3>TikTok</h3>
                        <p>{TIKTOK_HANDLE}</p>
                        <a
                          className="text-link"
                          href={TIKTOK_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Kunjungi TikTok <span>↗</span>
                        </a>
                      </div>
                    </motion.div>
                  </div>

                  <motion.div
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                    className="contact-form-wrap"
                  >
                    <h3>Kirim pesan lewat WhatsApp</h3>
                    <p className="form-note">
                      Isi form berikut, lalu pesanmu akan terbuka di WhatsApp dan siap dikirim.
                    </p>
                    <form onSubmit={handleKontakSubmit} noValidate>
                      <div className="form-row">
                        <label htmlFor="nama">Nama</label>
                        <input
                          type="text"
                          id="nama"
                          value={kontakForm.nama}
                          onChange={(e) => setKontakForm({ ...kontakForm, nama: e.target.value })}
                          placeholder="Nama kamu"
                        />
                      </div>
                      <div className="form-row">
                        <label htmlFor="produk-select">
                          Produk yang diminati <small>(opsional)</small>
                        </label>
                        <select
                          id="produk-select"
                          value={kontakForm.produk}
                          onChange={(e) => setKontakForm({ ...kontakForm, produk: e.target.value })}
                        >
                          <option value="">Pilih produk</option>
                          {PRODUK_LIST.map((p) => (
                            <option key={p.id} value={p.nama}>
                              {p.nama}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-row">
                        <label htmlFor="pesan">Pesan</label>
                        <textarea
                          id="pesan"
                          rows={5}
                          value={kontakForm.pesan}
                          onChange={(e) => setKontakForm({ ...kontakForm, pesan: e.target.value })}
                          placeholder="Tulis pertanyaan atau pesananmu"
                        />
                      </div>
                      <AnimatePresence>
                        {kontakError && (
                          <motion.p
                            initial={effectiveReduced ? false : { opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: easeCurve }}
                            className="form-error"
                            role="alert"
                          >
                            Mohon isi nama dan pesan terlebih dahulu.
                          </motion.p>
                        )}
                      </AnimatePresence>
                      <motion.button
                        whileHover={effectiveReduced ? undefined : { y: -2 }}
                        whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                        className="bu-btn btn-primary-custom"
                        type="submit"
                      >
                        <i className="bi bi-whatsapp" aria-hidden="true"></i> Lanjut ke WhatsApp
                      </motion.button>

                      <AnimatePresence>
                        {kontakWaUrl && (
                          <motion.div
                            initial={effectiveReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25, ease: easeCurve }}
                            className="mt-4 p-3 bg-[#fffdf9] border border-[#d9c5ab] text-xs text-[#39251d]"
                          >
                            Pesan siap dikirim:{' '}
                            <a
                              href={kontakWaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold underline text-[#713b27]"
                            >
                              Buka WhatsApp ({WA_TAMPIL}) ↗
                            </a>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </form>
                  </motion.div>
                </div>
              </section>
            </motion.div>
          )}

          {/* KERANJANG (keranjang.php) */}
          {page === 'keranjang' && (
            <motion.div
              key={`keranjang-${replayKey}`}
              initial={{ opacity: 0, y: slideY * 0.5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: effectiveReduced ? 0.01 : 0.28, ease: easeCurve }}
            >
              <section className="page-hero">
                <div className="bu-container">
                  <motion.nav
                    initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                    className="breadcrumb"
                    aria-label="Breadcrumb"
                  >
                    <button type="button" onClick={() => navigateTo('beranda')}>
                      Beranda
                    </button>
                    <span>/</span>
                    <span>Keranjang</span>
                  </motion.nav>
                  <motion.span
                    initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.8, delay: stagger * 0.5, ease: easeCurve }}
                    className="section-kicker inline-block"
                  >
                    KERANJANG BELANJA
                  </motion.span>
                  <motion.h1
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                  >
                    Pesananmu <em>sejauh ini.</em>
                  </motion.h1>
                </div>
              </section>

              <section className="bu-section cart-section">
                <div className="bu-container">
                  {cartLines.length === 0 ? (
                    renderEmptyCart()
                  ) : (
                    <div className="cart-grid">
                      <div className="cart-list">
                        <AnimatePresence initial={false}>
                          {cartLines.map((l, idx) => (
                            <motion.div
                              key={l.id}
                              layout={!effectiveReduced}
                              initial={effectiveReduced ? false : { opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={effectiveReduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
                              transition={{ duration: 0.25, delay: idx * 0.04, ease: easeCurve }}
                              className="cart-item"
                            >
                              <img className="cart-thumb" src={l.gambar} alt={l.nama} />
                              <div className="cart-item-info">
                                <h3>{l.nama}</h3>
                                <p>{formatRupiah(l.harga)}</p>
                              </div>
                              <div className="qty-control">
                                <button
                                  type="button"
                                  aria-label="Kurangi"
                                  onClick={() => updateCartQty(l.id, l.qty - 1)}
                                >
                                  −
                                </button>
                                <motion.span
                                  key={l.qty}
                                  initial={effectiveReduced ? false : { scale: 1.2 }}
                                  animate={{ scale: 1 }}
                                  transition={{ duration: 0.18, ease: easeCurve }}
                                >
                                  {l.qty}
                                </motion.span>
                                <button
                                  type="button"
                                  aria-label="Tambah"
                                  onClick={() => updateCartQty(l.id, l.qty + 1)}
                                >
                                  +
                                </button>
                              </div>
                              <strong className="cart-subtotal">{formatRupiah(l.subtotal)}</strong>
                              <motion.button
                                whileHover={effectiveReduced ? undefined : { scale: 1.12 }}
                                whileTap={effectiveReduced ? undefined : { scale: 0.9 }}
                                className="cart-remove"
                                type="button"
                                aria-label={`Hapus ${l.nama}`}
                                onClick={() => removeCartItem(l.id)}
                              >
                                <i className="bi bi-trash" aria-hidden="true"></i>
                              </motion.button>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>

                      <motion.aside
                        initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                        className="cart-summary"
                      >
                        <h3>Ringkasan</h3>
                        <div className="sum-row">
                          <span>Jumlah item</span>
                          <span>{totalCartItems}</span>
                        </div>
                        <div className="sum-row total">
                          <span>Total</span>
                          <motion.strong
                            key={cartTotal}
                            initial={effectiveReduced ? false : { scale: 1.06 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.2, ease: easeCurve }}
                          >
                            {formatRupiah(cartTotal)}
                          </motion.strong>
                        </div>
                        <motion.button
                          type="button"
                          whileHover={effectiveReduced ? undefined : { y: -2 }}
                          whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                          className="bu-btn btn-primary-custom"
                          onClick={() => navigateTo('checkout')}
                        >
                          Lanjut ke Checkout <span>→</span>
                        </motion.button>
                        <button
                          type="button"
                          className="text-link"
                          onClick={() => navigateTo('produk')}
                        >
                          + Tambah produk lain
                        </button>
                      </motion.aside>
                    </div>
                  )}
                </div>
              </section>
            </motion.div>
          )}

          {/* CHECKOUT (checkout.php) */}
          {page === 'checkout' && (
            <motion.div
              key={`checkout-${replayKey}`}
              initial={{ opacity: 0, y: slideY * 0.5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: effectiveReduced ? 0.01 : 0.28, ease: easeCurve }}
            >
              <section className="page-hero">
                <div className="bu-container">
                  <motion.nav
                    initial={effectiveReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.7, ease: easeCurve }}
                    className="breadcrumb"
                    aria-label="Breadcrumb"
                  >
                    <button type="button" onClick={() => navigateTo('beranda')}>
                      Beranda
                    </button>
                    <span>/</span>
                    <button type="button" onClick={() => navigateTo('keranjang')}>
                      Keranjang
                    </button>
                    <span>/</span>
                    <span>Checkout</span>
                  </motion.nav>
                  <motion.span
                    initial={effectiveReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration * 0.8, delay: stagger * 0.5, ease: easeCurve }}
                    className="section-kicker inline-block"
                  >
                    CHECKOUT
                  </motion.span>
                  <motion.h1
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                  >
                    Satu langkah lagi, <em>lewat WhatsApp.</em>
                  </motion.h1>
                  <motion.p
                    initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: baseDuration, delay: stagger * 2, ease: easeCurve }}
                  >
                    Isi data pemesan, lalu rincian pesananmu akan terbuka di WhatsApp dan siap
                    dikirim.
                  </motion.p>
                </div>
              </section>

              <section className="bu-section cart-section">
                <div className="bu-container">
                  {checkoutDoneUrl ? (
                    <motion.div
                      initial={effectiveReduced ? false : { opacity: 0, scale: 0.96, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: baseDuration, ease: easeCurve }}
                      className="empty-cart"
                    >
                      <motion.span
                        initial={effectiveReduced ? false : { scale: 0.65, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: baseDuration * 0.85, delay: 0.08, ease: easeCurve }}
                        className="contact-icon big"
                      >
                        <i className="bi bi-check2" aria-hidden="true"></i>
                      </motion.span>
                      <h2>Pesanan siap dikirim</h2>
                      <p>
                        Rincian pesananmu sudah tersusun untuk WhatsApp. Tekan tombol di bawah
                        untuk mengirim.
                      </p>
                      <motion.a
                        whileHover={effectiveReduced ? undefined : { y: -2 }}
                        whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                        className="bu-btn btn-primary-custom"
                        href={checkoutDoneUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-whatsapp" aria-hidden="true"></i> Buka WhatsApp
                      </motion.a>
                      <button
                        type="button"
                        className="text-link mt-2"
                        onClick={() => navigateTo('beranda')}
                      >
                        Kembali ke beranda
                      </button>
                    </motion.div>
                  ) : cartLines.length === 0 ? (
                    renderEmptyCart()
                  ) : (
                    <div className="checkout-grid">
                      <motion.div
                        initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration, ease: easeCurve }}
                        className="contact-form-wrap"
                      >
                        <h3>Data pemesan</h3>
                        <p className="form-note">
                          Data ini hanya dipakai untuk menyusun pesan WhatsApp.
                        </p>
                        <form onSubmit={handleCheckoutSubmit} noValidate>
                          <div className="form-row">
                            <label htmlFor="coNama">Nama</label>
                            <input
                              type="text"
                              id="coNama"
                              value={checkoutForm.nama}
                              onChange={(e) =>
                                setCheckoutForm({ ...checkoutForm, nama: e.target.value })
                              }
                              placeholder="Nama kamu"
                            />
                          </div>
                          <div className="form-row">
                            <label htmlFor="coAlamat">Alamat pengiriman</label>
                            <textarea
                              id="coAlamat"
                              rows={3}
                              value={checkoutForm.alamat}
                              onChange={(e) =>
                                setCheckoutForm({ ...checkoutForm, alamat: e.target.value })
                              }
                              placeholder="Alamat lengkap"
                            />
                          </div>
                          <div className="form-row">
                            <label htmlFor="coCatatan">
                              Catatan <small>(opsional)</small>
                            </label>
                            <textarea
                              id="coCatatan"
                              rows={2}
                              value={checkoutForm.catatan}
                              onChange={(e) =>
                                setCheckoutForm({ ...checkoutForm, catatan: e.target.value })
                              }
                              placeholder="Contoh: tolong dikemas rapi"
                            />
                          </div>
                          <AnimatePresence>
                            {checkoutError && (
                              <motion.p
                                initial={effectiveReduced ? false : { opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.2, ease: easeCurve }}
                                className="form-error"
                                role="alert"
                              >
                                Mohon isi nama dan alamat terlebih dahulu.
                              </motion.p>
                            )}
                          </AnimatePresence>
                          <motion.button
                            whileHover={effectiveReduced ? undefined : { y: -2 }}
                            whileTap={effectiveReduced ? undefined : { scale: 0.97 }}
                            className="bu-btn btn-primary-custom"
                            type="submit"
                          >
                            <i className="bi bi-whatsapp" aria-hidden="true"></i> Kirim Pesanan via
                            WhatsApp
                          </motion.button>
                        </form>
                      </motion.div>

                      <motion.aside
                        initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.7 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: baseDuration, delay: stagger, ease: easeCurve }}
                        className="cart-summary"
                      >
                        <h3>Pesananmu</h3>
                        {cartLines.map((l) => (
                          <div key={l.id} className="sum-row">
                            <span>
                              {l.nama} × {l.qty}
                            </span>
                            <span>{formatRupiah(l.subtotal)}</span>
                          </div>
                        ))}
                        <div className="sum-row total">
                          <span>Total</span>
                          <strong>{formatRupiah(cartTotal)}</strong>
                        </div>
                        <p className="form-note">
                          Detail pengiriman dan pembayaran dikonfirmasi langsung lewat WhatsApp.
                        </p>
                        <button
                          type="button"
                          className="text-link"
                          onClick={() => navigateTo('keranjang')}
                        >
                          ← Ubah pesanan
                        </button>
                      </motion.aside>
                    </div>
                  )}
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer matching includes/footer.php */}
      <footer className="site-footer">
        <div className="bu-container footer-main">
          <motion.div
            initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: baseDuration * 0.9, ease: easeCurve }}
            className="footer-brand"
          >
            <motion.button
              type="button"
              whileHover={effectiveReduced ? undefined : { scale: 1.06, rotate: -2 }}
              whileTap={effectiveReduced ? undefined : { scale: 0.96 }}
              className="brand brand-light"
              onClick={() => navigateTo('beranda')}
              aria-label="Beranda Berkat Usaha"
            >
              <img className="brand-logo" src={ASSET_LOGO} alt="Logo Berkat Usaha" />
            </motion.button>
            <p>
              Menghadirkan camilan dan olahan khas Minangkabau untuk menemani momen kebersamaan.
            </p>
          </motion.div>

          <motion.div
            initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: baseDuration * 0.9, delay: stagger * 0.7, ease: easeCurve }}
            className="footer-column"
          >
            <h4>Jelajahi</h4>
            <button type="button" onClick={() => navigateTo('beranda')}>
              Beranda
            </button>
            <button type="button" onClick={() => navigateTo('produk')}>
              Produk
            </button>
            <button type="button" onClick={() => navigateTo('tentang')}>
              Tentang Kami
            </button>
          </motion.div>

          <motion.div
            initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: baseDuration * 0.9, delay: stagger * 1.4, ease: easeCurve }}
            className="footer-column"
          >
            <h4>Bantuan</h4>
            <button type="button" onClick={() => navigateTo('kontak')}>
              Hubungi Kami
            </button>
            <button type="button" onClick={() => navigateTo('keranjang')}>
              Keranjang
            </button>
            <button type="button" onClick={() => navigateTo('checkout')}>
              Checkout
            </button>
          </motion.div>

          <motion.div
            initial={effectiveReduced ? false : { opacity: 0, y: slideY * 0.6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: baseDuration * 0.9, delay: stagger * 2.1, ease: easeCurve }}
            className="footer-column"
          >
            <h4>Temukan Kami</h4>
            <p>Padang, Sumatera Barat</p>
            <p>WhatsApp: {WA_TAMPIL}</p>
            <div className="social-links">
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TikTok ${TIKTOK_HANDLE}`}
              >
                <i className="bi bi-tiktok" aria-hidden="true"></i>
              </a>
              <a
                href={linkWhatsApp('Halo Berkat Usaha, saya ingin bertanya.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="bi bi-whatsapp" aria-hidden="true"></i>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={effectiveReduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: baseDuration, delay: stagger * 1.5, ease: easeCurve }}
          className="bu-container footer-bottom"
        >
          <span>© 2026 Berkat Usaha. Seluruh hak cipta dilindungi.</span>
          <span>Dibuat dengan semangat tradisi.</span>
        </motion.div>
      </footer>

      {/* Toast Notification matching footer.php + script.js */}
      <AnimatePresence>
        {toastProduct && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            className="bu-toast"
            role="status"
            aria-live="polite"
          >
            <i className="bi bi-check-circle" aria-hidden="true"></i> {toastProduct} ditambahkan.
            <button type="button" onClick={() => navigateTo('keranjang')}>
              Lihat keranjang
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Discreet Floating Web Designer Motion Simulator Controls */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={triggerReplay}
          title="Putar ulang animasi halaman"
          aria-label="Putar ulang animasi halaman"
          className="h-10 px-3 inline-flex items-center gap-1.5 bg-[#fffdf9] text-[#39251d] border border-[#d9c5ab] shadow-md hover:bg-[#f5ebdd] rounded text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 text-[#713b27]" aria-hidden="true" />
          <span className="hidden sm:inline">Putar Ulang</span>
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="h-10 px-3.5 inline-flex items-center gap-2 bg-[#39251d] text-[#fffdf9] shadow-md hover:bg-[#713b27] rounded text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Code2 className="w-4 h-4 text-[#d99a45]" aria-hidden="true" />
          <span>Panel Animasi</span>
        </button>
      </div>

      <MotionDesignerDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        config={motionConfig}
        onChangeConfig={setMotionConfig}
        onReplay={triggerReplay}
      />
      </div>
    </MotionProvider>
  );
}
