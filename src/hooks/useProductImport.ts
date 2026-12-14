"use client";

/* eslint-disable @typescript-eslint/no-explicit-any -- filas de CSV sin tipo */
import { useRef, useState } from "react";
import Papa from "papaparse";
import toast from "react-hot-toast";

/** Importación de productos por CSV: leer, previsualizar cambios y confirmar. */
export const useProductImport = () => {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [previewSummary, setPreviewSummary] = useState({ newCount: 0, modifiedCount: 0, unmodifiedCount: 0, imageConflictsCount: 0 });
  const [productsToImport, setProductsToImport] = useState<{ newProducts: any[]; modifiedProducts: any[] }>({ newProducts: [], modifiedProducts: [] });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const loadingToast = toast.loading("Procesando archivo CSV...");

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const mappedProducts = results.data.map((row: any) => {
            const imgCol = row.Imagen || row.Imagen_URL || row.Imagen_1 || row.Image || null;
            
            return {
              ...(row.ID_Producto ? { id: row.ID_Producto } : {}),
              name: row.Nombre_Producto || row.Producto_Comercial || "Sin Nombre",
              description: row.Descripcion_Comercial || row.Descripcion_Corta || "",
              stock: 0,
              category: row.Categoria || null,
              brand: row.Marca || null,
              family: row.Familia_Catalogo || null,
              subcategory: row.Subcategoria || null,
              model: row.Modelo || null,
              ...(imgCol ? { imageUrl: imgCol, images: [imgCol] } : {}),
              isActive: row.Publicar !== 'No',
            };
          });

          toast.loading("Generando previsualización de importación...", { id: loadingToast });

          const response = await fetch('/api/products/import-preview', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(mappedProducts)
          });

          const resData = await response.json();
          if (!response.ok) throw new Error(resData.error);

          setPreviewSummary({
            newCount: resData.newProducts.length,
            modifiedCount: resData.modifiedProducts.length,
            unmodifiedCount: resData.unmodifiedCount,
            imageConflictsCount: resData.imageConflictsCount
          });

          setProductsToImport({
            newProducts: resData.newProducts,
            modifiedProducts: resData.modifiedProducts
          });

          toast.dismiss(loadingToast);
          setIsPreviewModalOpen(true);
          setIsUploading(false);
        } catch (err: any) {
          toast.error(`Error: ${err.message}`, { id: loadingToast });
          setIsUploading(false);
          if (fileInputRef.current) fileInputRef.current.value = "";
        }
      },
      error: (error: any) => {
        toast.error(`Error al leer el archivo: ${error.message}`, { id: loadingToast });
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
      }
    });
  };

  const handleConfirmImport = async (imageAction: "keep" | "replace") => {
    setIsUploading(true);
    const loadingToast = toast.loading("Guardando productos en la base de datos...");
    try {
      const allToImport = [
        ...productsToImport.newProducts,
        ...productsToImport.modifiedProducts
      ];

      const response = await fetch('/api/products/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: allToImport,
          imageAction
        })
      });

      const resData = await response.json();
      if (!response.ok) throw new Error(resData.error);

      toast.success(`Se importaron ${resData.count} productos exitosamente`, { id: loadingToast });
      setIsPreviewModalOpen(false);
      window.location.reload();
    } catch (err: any) {
      toast.error(`Error: ${err.message}`, { id: loadingToast });
      setIsUploading(false);
    }
  };

  const closePreview = () => {
    setIsPreviewModalOpen(false);
    if (fileInputRef.current) fileInputRef.current.value = ""; // permite volver a elegir el mismo archivo
  };

  return { isUploading, fileInputRef, handleFileUpload, isPreviewModalOpen, closePreview, previewSummary, handleConfirmImport };
};
