"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Download, Plus, Upload } from "lucide-react";
import toast from "react-hot-toast";
import { ConfirmDialog } from "@/components/molecules/ConfirmDialog";
import { ImportPreviewModal } from "@/components/organisms/ImportPreviewModal";
import { ProductForm } from "@/components/organisms/ProductForm";
import { BulkBar } from "@/components/organisms/products/BulkBar";
import { PhotoProgress } from "@/components/organisms/products/PhotoProgress";
import { ProductItem } from "@/components/organisms/products/ProductItem";
import { ProductToolbar, type ProductView } from "@/components/organisms/products/ProductToolbar";
import { useAdminProducts } from "@/hooks/useAdminProducts";
import { useImageUpload } from "@/hooks/useImageUpload";
import { useProductImport } from "@/hooks/useProductImport";
import { EMPTY_FILTERS, facet, filterProducts, filtersToQuery, productPhotos, type ProductFilters } from "@/lib/products/filters";
import { getProductPath } from "@/lib/seo/productSeoPilot4";
import type { Product } from "@/types/product.types";
import styles from "./ProductsAdmin.module.css";

const PAGE_SIZE = 48;
const n = (v: number) => v.toLocaleString("es-MX");
const distinct = (values: (string | null)[]) => [...new Set(values.filter((v): v is string => Boolean(v)))].sort((a, b) => a.localeCompare(b, "es"));

interface Confirmation {
  title: string;
  text: string;
  confirmLabel: string;
  danger?: boolean;
  run: () => void;
}

/** Pantalla Productos del admin: estado, llamadas a la API y armado de los componentes. */
export const ProductsAdmin = ({ initialFilters, initialView }: { initialFilters: ProductFilters; initialView: ProductView }) => {
  const { products, isLoading, error, fetchProducts, addProduct, updateProduct, setVisibility, hardDeleteProduct } = useAdminProducts();
  const { uploadImage } = useImageUpload();
  const { isUploading: isImporting, fileInputRef, handleFileUpload, isPreviewModalOpen, closePreview, previewSummary, handleConfirmImport } = useProductImport();

  const [filters, setFilters] = useState(initialFilters);
  const [view, setView] = useState<ProductView>(initialView);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [busy, setBusy] = useState<ReadonlySet<string>>(new Set());
  const [justDone, setJustDone] = useState<ReadonlySet<string>>(new Set());
  const [editing, setEditing] = useState<{ product: Product | null; nextId: string | null } | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [hiddenNow, setHiddenNow] = useState<string[]>([]); // para deshacer "quitar los sin foto"
  const pasteTarget = useRef<string | null>(null);
  const listTop = useRef<HTMLDivElement>(null);
  const listScroll = useRef(0);

  const deferred = useDeferredValue(filters);
  const shown = useMemo(() => filterProducts(products, deferred, justDone), [products, deferred, justDone]);
  const categories = useMemo(() => facet(products, deferred, "category"), [products, deferred]);
  const brands = useMemo(() => facet(products, deferred, "brand"), [products, deferred]);
  const suggestions = useMemo(() => ({
    category: distinct(products.map((p) => p.category)),
    subcategory: distinct(products.map((p) => p.subcategory)),
    brand: distinct(products.map((p) => p.brand)),
  }), [products]);

  const inStore = products.filter((p) => p.isActive);
  const withPhoto = products.filter((p) => p.imageUrl).length;
  const visibleWithout = inStore.filter((p) => !p.imageUrl);
  const pages = Math.max(1, Math.ceil(shown.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = shown.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const pageSelected = visible.length > 0 && visible.every((p) => selected.has(p.id));

  const syncUrl = (f: ProductFilters, v: ProductView) => {
    const query = filtersToQuery(f);
    const extra = v === "fotos" ? `${query ? "&" : "?"}vista=fotos` : "";
    window.history.replaceState(null, "", `/admin/products${query}${extra}`);
  };
  const changeFilters = (patch: Partial<ProductFilters>, nextView = view) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    setView(nextView);
    setPage(1);
    setSelected(new Set());
    setJustDone(new Set());
    syncUrl(next, nextView);
  };
  const changePage = (to: number) => {
    setPage(to);
    listTop.current?.scrollIntoView({ block: "start" });
  };

  const markBusy = (ids: string[], on: boolean) => setBusy((prev) => {
    const next = new Set(prev);
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
    return next;
  });

  /** Sube las fotos y las guarda de inmediato; si ya había, se agregan al final sin cambiar la portada. */
  const addPhotos = async (product: Product, files: File[]) => {
    if (files.length === 0 || busy.has(product.id)) return;
    markBusy([product.id], true);
    try {
      const urls: string[] = [];
      for (const file of files) {
        const url = await uploadImage(file); // avisa por su cuenta si falla
        if (url) urls.push(url);
      }
      if (urls.length === 0) return;
      const images = [...productPhotos(product), ...urls];
      setJustDone((prev) => new Set(prev).add(product.id));
      await updateProduct(product.id, { imageUrl: images[0], images });
      toast.success(`${urls.length === 1 ? "Foto guardada" : `${urls.length} fotos guardadas`}${product.isActive ? "" : ". El producto sigue oculto"}`);
    } catch {
      toast.error(`No se pudo guardar la foto de ${product.name}`);
    } finally {
      markBusy([product.id], false);
    }
  };

  // Pegar (⌘V / Ctrl+V) una imagen copiada sobre el producto que está bajo el cursor.
  const onPaste = useRef<(e: ClipboardEvent) => void>(() => {});
  useEffect(() => {
    onPaste.current = (e) => {
      if (editing || confirmation || isPreviewModalOpen) return;
      const files = [...(e.clipboardData?.files ?? [])].filter((f) => f.type.startsWith("image/"));
      const product = visible.find((p) => p.id === pasteTarget.current);
      if (files.length === 0 || !product) return;
      e.preventDefault();
      void addPhotos(product, files);
    };
  });
  useEffect(() => {
    const listener = (e: ClipboardEvent) => onPaste.current(e);
    window.addEventListener("paste", listener);
    return () => window.removeEventListener("paste", listener);
  }, []);

  const changeVisibility = async (ids: string[], isActive: boolean): Promise<boolean> => {
    markBusy(ids, true);
    try {
      await setVisibility(ids, isActive);
      const what = ids.length === 1 ? "Producto" : `${n(ids.length)} productos`;
      const state = ids.length === 1 ? (isActive ? "visible en la tienda" : "oculto") : (isActive ? "visibles en la tienda" : "ocultos");
      toast.success(`${what} ${state}`);
      setSelected(new Set());
      return true;
    } catch (e) {
      toast.error((e as Error).message);
      return false;
    } finally {
      markBusy(ids, false);
    }
  };
  const askBulk = (isActive: boolean) => {
    const ids = [...selected];
    const what = ids.length === 1 ? "1 producto" : `${n(ids.length)} productos`;
    setConfirmation({
      title: isActive ? `¿Mostrar ${what} en la tienda?` : `¿Ocultar ${what} de la tienda?`,
      text: isActive ? "Los clientes podrán verlos y cotizarlos." : "Dejarán de aparecer para los clientes. No se borra nada.",
      confirmLabel: isActive ? "Mostrar" : "Ocultar",
      run: () => void changeVisibility(ids, isActive),
    });
  };
  const askHideWithoutPhoto = () => {
    const ids = visibleWithout.map((p) => p.id);
    setConfirmation({
      title: `¿Quitar de la tienda ${ids.length === 1 ? "1 producto" : `${n(ids.length)} productos`} sin foto?`,
      text: `Quedarán a la venta ${n(inStore.length - ids.length)}. Las páginas de los demás dejarán de abrir para clientes y Google. No se borra nada: puedes volver a mostrarlos cuando quieras.`,
      confirmLabel: "Quitar de la tienda",
      run: () => void changeVisibility(ids, false).then((ok) => { if (ok) setHiddenNow(ids); }),
    });
  };
  const askDelete = (product: Product) => setConfirmation({
    title: "¿Eliminar este producto?",
    text: `${product.name}. Se borra para siempre. Si solo quieres quitarlo de la tienda, ocúltalo.`,
    confirmLabel: "Eliminar",
    danger: true,
    run: () => void toast.promise(hardDeleteProduct(product.id), {
      loading: "Eliminando producto…",
      success: "Producto eliminado",
      error: (e: Error) => e.message,
    }),
  });

  const toggleSelected = (ids: string[], on: boolean) => setSelected((prev) => {
    const next = new Set(prev);
    ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
    return next;
  });

  const openEditor = (product: Product | null) => {
    const index = product ? shown.findIndex((p) => p.id === product.id) : -1;
    if (!editing) listScroll.current = window.scrollY;
    setEditing({ product, nextId: index >= 0 ? shown[index + 1]?.id ?? null : null });
    window.scrollTo(0, 0);
  };
  const closeEditor = () => {
    setEditing(null);
    requestAnimationFrame(() => window.scrollTo(0, listScroll.current));
  };
  const save = async (data: Partial<Product>, goNext: boolean) => {
    if (!editing) return;
    const { product, nextId } = editing;
    if (product) {
      setJustDone((prev) => new Set(prev).add(product.id));
      await updateProduct(product.id, data);
    } else {
      await addProduct(data);
    }
    const next = goNext ? products.find((p) => p.id === nextId) : undefined;
    if (next) openEditor(next);
    else closeEditor();
  };

  if (editing) {
    const { product, nextId } = editing;
    return (
      <div className={styles.page}>
        <button type="button" className={styles.back} onClick={closeEditor}><ArrowLeft size={17} aria-hidden /> Volver a productos</button>
        <h1 className={styles.title}>{product ? "Editar producto" : "Nuevo producto"}</h1>
        <p className={styles.subtitle}>{product ? product.name : "Con marca y categoría, los clientes lo encuentran en los filtros de la tienda."}</p>
        <ProductForm key={product?.id ?? "nuevo"} initialData={product ?? undefined} suggestions={suggestions} canGoNext={nextId !== null} onSubmit={save} onCancel={closeEditor} />
      </div>
    );
  }

  const hasFilters = filtersToQuery({ ...filters, sort: "recientes" }) !== "";
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <h1 className={styles.title}>Productos</h1>
        <div className={styles.actions}>
          <input type="file" accept=".csv" hidden ref={fileInputRef} onChange={handleFileUpload} />
          <button type="button" className={styles.btn} onClick={() => fileInputRef.current?.click()} disabled={isImporting}><Upload size={17} aria-hidden /> {isImporting ? "Leyendo…" : "Importar CSV"}</button>
          <a className={styles.btn} href="/api/products/export" download><Download size={17} aria-hidden /> Descargar Excel</a>
          <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={() => openEditor(null)}><Plus size={18} aria-hidden /> Nuevo producto</button>
        </div>
      </header>

      {error && products.length === 0 ? (
        <div className={styles.empty}>
          <strong>No se pudieron cargar los productos</strong>
          <button type="button" className={styles.btn} onClick={() => void fetchProducts()}>Reintentar</button>
        </div>
      ) : isLoading && products.length === 0 ? (
        <div className={styles.skeleton} role="status" aria-label="Cargando productos">{Array.from({ length: 8 }, (_, i) => <span key={i} />)}</div>
      ) : (
        <>
          {withPhoto < products.length && (
            <PhotoProgress
              withPhoto={withPhoto} total={products.length} visibleWithout={visibleWithout.length}
              undoCount={hiddenNow.length} busy={busy.size > 0}
              onStart={() => changeFilters({ ...EMPTY_FILTERS, photo: "sin" }, "fotos")}
              onHide={askHideWithoutPhoto}
              onUndo={() => void changeVisibility(hiddenNow, true).then((ok) => { if (ok) setHiddenNow([]); })}
            />
          )}
          <div ref={listTop} className={styles.anchor} />
          <ProductToolbar
            filters={filters}
            counts={{ todos: products.length, visibles: inStore.length, ocultos: products.length - inStore.length }}
            categories={categories} brands={brands} shown={shown.length} hasFilters={hasFilters} view={view}
            onChange={changeFilters}
            onClear={() => changeFilters({ ...EMPTY_FILTERS, sort: filters.sort })}
            onView={(v) => { setView(v); syncUrl(filters, v); }}
          />
          {view === "fotos" && visible.length > 0 && <p className={styles.tip}>Cada foto se guarda sola. También puedes copiar una imagen, poner el cursor sobre el producto y pegarla con ⌘V o Ctrl+V.</p>}

          {visible.length === 0 ? (
            <div className={styles.empty}>
              <strong>{products.length === 0 ? "Aún no hay productos" : "Ningún producto coincide"}</strong>
              <span>{products.length === 0 ? "Crea el primero o importa tu catálogo en CSV." : "Prueba con otra búsqueda o quita los filtros."}</span>
            </div>
          ) : (
            <div className={view === "lista" ? styles.panel : undefined}>
              <label className={view === "lista" ? styles.selectAll : styles.selectAllGrid}>
                <input type="checkbox" checked={pageSelected} onChange={() => toggleSelected(visible.map((p) => p.id), !pageSelected)} />
                Seleccionar esta página
              </label>
              <ul className={view === "lista" ? styles.list : styles.grid}>
                {visible.map((p) => (
                  <ProductItem
                    key={p.id} product={p} variant={view} publicPath={getProductPath(p.id)}
                    selected={selected.has(p.id)} busy={busy.has(p.id)}
                    onSelect={() => toggleSelected([p.id], !selected.has(p.id))}
                    onEdit={() => openEditor(p)}
                    onToggle={() => void changeVisibility([p.id], !p.isActive)}
                    onDelete={() => askDelete(p)}
                    onFiles={(files) => void addPhotos(p, files)}
                    onTarget={() => { pasteTarget.current = p.id; }}
                  />
                ))}
              </ul>
            </div>
          )}

          {pages > 1 && (
            <nav className={styles.pager} aria-label="Páginas">
              <button type="button" className={styles.btn} disabled={current === 1} onClick={() => changePage(current - 1)}><ChevronLeft size={17} aria-hidden /> Anterior</button>
              <span>Página {n(current)} de {n(pages)}</span>
              <button type="button" className={styles.btn} disabled={current === pages} onClick={() => changePage(current + 1)}>Siguiente <ChevronRight size={17} aria-hidden /></button>
            </nav>
          )}
          {selected.size > 0 && (
            <BulkBar selected={selected.size} total={shown.length} onSelectAll={() => setSelected(new Set(shown.map((p) => p.id)))} onShow={() => askBulk(true)} onHide={() => askBulk(false)} onClear={() => setSelected(new Set())} />
          )}
        </>
      )}

      {confirmation && <ConfirmDialog {...confirmation} onConfirm={confirmation.run} onClose={() => setConfirmation(null)} />}
      <ImportPreviewModal isOpen={isPreviewModalOpen} onClose={closePreview} onConfirm={handleConfirmImport} summary={previewSummary} isImporting={isImporting} />
    </div>
  );
};
