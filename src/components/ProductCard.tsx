import { motion } from 'motion/react';
import { formatRupiah, ProductItem } from '../data/berkatUsahaData';
import { HoverStyle } from '../types/motion';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: ProductItem;
  index: number;
  baseDuration: number;
  slideY: number;
  stagger: number;
  easeCurve: [number, number, number, number];
  hoverStyle: HoverStyle;
  effectiveReduced: boolean;
  onOpenDetail: (id: number) => void;
}

export function ProductCard({
  product,
  index,
  baseDuration,
  slideY,
  stagger,
  easeCurve,
  hoverStyle,
  effectiveReduced,
  onOpenDetail,
}: ProductCardProps) {
  const hoverAnim = effectiveReduced
    ? undefined
    : hoverStyle === 'scale'
      ? { scale: 1.02, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] as const } }
      : hoverStyle === 'lift'
        ? { y: -4, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] as const } }
        : { y: -1, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] as const } };

  return (
    <motion.article
      layout={!effectiveReduced}
      initial={{ opacity: 0, y: slideY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: baseDuration,
        delay: index * stagger,
        ease: easeCurve,
      }}
      whileHover={hoverAnim}
      whileTap={effectiveReduced ? undefined : { scale: 0.985 }}
      className="product-card"
      data-kategori={product.kategori}
    >
      <button
        type="button"
        onClick={() => onOpenDetail(product.id)}
        className="product-art"
        aria-label={`Lihat ${product.nama}`}
      >
        <motion.span
          initial={effectiveReduced ? false : { opacity: 0, x: -6 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: Math.max(0.25, baseDuration * 0.6), delay: index * stagger + 0.08, ease: easeCurve }}
          className="product-tag"
        >
          {product.kategori}
        </motion.span>
        <ResilientImage
          src={product.gambar}
          alt={`Kemasan ${product.nama}`}
          fallbackTitle={product.nama}
          className="w-full h-full"
        />
      </button>

      <div className="product-info">
        <div>
          <h3>{product.nama}</h3>
          <p>{product.ringkas}</p>
        </div>
        <strong>{formatRupiah(product.harga)}</strong>
      </div>

      <button
        type="button"
        onClick={() => onOpenDetail(product.id)}
        className="product-link"
      >
        Lihat detail <span>↗</span>
      </button>
    </motion.article>
  );
}
