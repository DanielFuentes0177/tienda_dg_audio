"use client";

import { useState, type DragEvent } from "react";
import { Camera, ExternalLink, ImageOff, LoaderCircle, Pencil, Search, Trash2 } from "lucide-react";
import { Switch } from "@/components/molecules/Switch";
import { productPhotos } from "@/lib/products/filters";
import type { Product } from "@/types/product.types";
import styles from "./ProductItem.module.css";

export interface ProductItemProps {
  product: Product;
  variant: "lista" | "fotos";
  publicPath: string;
  selected: boolean;
  /** Subiendo foto o guardando cambios de este producto. */
  busy: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onToggle: () => void;
  onDelete: () => void;
  onFiles: (files: File[]) => void;
  /** El cursor o el foco entra al producto: es el destino al pegar una imagen. */
  onTarget: () => void;
}

const ACCEPT = "image/jpeg,image/png,image/webp";
const searchUrl = (p: Product) => `https://www.google.com/search?tbm=isch&q=${encodeURIComponent([p.brand, p.model].filter(Boolean).join(" ") || p.name)}`;

/** Un producto del admin, como fila o como tarjeta de foto. Acepta imágenes arrastradas en toda su superficie. */
export const ProductItem = ({ product, variant, publicPath, selected, busy, onSelect, onEdit, onToggle, onDelete, onFiles, onTarget }: ProductItemProps) => {
  const [dragging, setDragging] = useState(false);
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null);
  const photos = productPhotos(product);
  const cover = product.imageUrl || photos[0] || null;
  const broken = cover !== null && brokenUrl === cover;

  const drop = {
    onDragOver: (e: DragEvent) => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setDragging(true); } },
    onDragLeave: (e: DragEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false); },
    onDrop: (e: DragEvent) => { e.preventDefault(); setDragging(false); if (!busy) onFiles([...e.dataTransfer.files]); },
  };

  const photo = cover ? (
    <button type="button" className={styles.photo} onClick={onEdit} aria-label={`Editar ${product.name}`}>
      {broken
        ? <span className={styles.hint}><ImageOff size={22} aria-hidden />{variant === "fotos" && "La foto no carga"}</span>
        // eslint-disable-next-line @next/next/no-img-element
        : <img src={cover} alt="" loading="lazy" onError={() => setBrokenUrl(cover)} />}
      {variant === "fotos" && photos.length > 1 && <span className={styles.more}>{photos.length} fotos</span>}
    </button>
  ) : (
    <label className={`${styles.photo} ${styles.noPhoto}`} title="Subir foto">
      <input type="file" accept={ACCEPT} multiple disabled={busy} aria-label={`Subir foto de ${product.name}`} onChange={(e) => { const files = [...(e.target.files ?? [])]; e.target.value = ""; if (files.length) onFiles(files); }} />
      <span className={styles.hint}><Camera size={variant === "fotos" ? 28 : 20} aria-hidden />{variant === "fotos" && "Elige, arrastra o pega una foto"}</span>
    </label>
  );

  const meta = [product.brand, product.model].filter(Boolean).join(" · ");
  return (
    <li
      className={`${variant === "fotos" ? styles.card : styles.row} ${selected ? styles.selected : ""} ${dragging ? styles.dragging : ""} ${product.isActive ? "" : styles.hidden}`}
      onPointerEnter={onTarget} onFocus={onTarget} aria-busy={busy} {...drop}
    >
      <label className={styles.check}><input type="checkbox" checked={selected} onChange={onSelect} aria-label={`Seleccionar ${product.name}`} /></label>
      <div className={styles.photoWrap}>
        {photo}
        {busy && <span className={styles.busy}><LoaderCircle size={22} aria-label="Guardando" /></span>}
      </div>
      <div className={styles.info}>
        <button type="button" className={styles.name} onClick={onEdit} title={product.name}>{product.name}</button>
        <div className={styles.meta}>{meta || "Sin marca ni modelo"}</div>
      </div>
      {variant === "lista" && <div className={styles.category}>{product.category ?? "Sin categoría"}</div>}
      {variant === "lista" && (
        <div className={styles.state}>
          <Switch checked={product.isActive} disabled={busy} onChange={onToggle} label={product.isActive ? `Ocultar ${product.name} de la tienda` : `Mostrar ${product.name} en la tienda`} />
          <span>{product.isActive ? "En la tienda" : "Oculto"}</span>
        </div>
      )}
      <div className={styles.actions}>
        <button type="button" className={styles.icon} onClick={onEdit} title="Editar" aria-label={`Editar ${product.name}`}><Pencil size={16} /></button>
        {!cover && <a className={styles.icon} href={searchUrl(product)} target="_blank" rel="noopener noreferrer" title="Buscar foto en Google" aria-label={`Buscar foto de ${product.name} en Google`}><Search size={16} /></a>}
        {product.isActive && <a className={styles.icon} href={publicPath} target="_blank" rel="noopener noreferrer" title="Ver en la tienda" aria-label={`Ver ${product.name} en la tienda`}><ExternalLink size={16} /></a>}
        {variant === "lista" && <button type="button" className={`${styles.icon} ${styles.delete}`} onClick={onDelete} title="Eliminar" aria-label={`Eliminar ${product.name}`}><Trash2 size={16} /></button>}
      </div>
    </li>
  );
};
