"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/organisms/Navbar";
import { useCart } from "@/context/CartContext";
import {
  NAV_LINKS,
  SITE,
  SERVICE_MENU_GROUPS,
  SERVICE_DIRECTORY_LINK,
  SERVICE_DIRECTORY_SUMMARY,
  isServiceRoute,
} from "@/content/site";

/** Contenedor (smart): conecta Navbar con la ruta y el carrito. */
export const SiteNavbar = () => {
  const pathname = usePathname() ?? "/";
  const { itemCount, setIsDrawerOpen } = useCart();

  if (pathname.startsWith("/admin")) return null;

  return (
    <Navbar
      links={NAV_LINKS}
      megaMenu={{
        triggerHref: "/#soluciones",
        groups: SERVICE_MENU_GROUPS,
        summary: SERVICE_DIRECTORY_SUMMARY,
        directory: SERVICE_DIRECTORY_LINK,
      }}
      cart={{ label: "Mi cotización", count: itemCount, onClick: () => setIsDrawerOpen(true) }}
      cta={{ label: "Cotizar", href: SITE.whatsappProjectUrl }}
      pathname={pathname}
      homeHref={`${SITE.url}/`}
      adaptiveTheme={isServiceRoute(pathname)}
    />
  );
};
