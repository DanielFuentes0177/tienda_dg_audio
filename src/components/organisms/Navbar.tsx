"use client";

import React, { useState, useEffect, useRef } from "react";
import { AppLink } from "@/components/atoms/AppLink";
import Image from "next/image";
import { ChevronDown, MessageCircle, ShoppingBag } from "lucide-react";
import { NavbarMegaMenu, type NavbarMegaMenuProps } from "./NavbarMegaMenu";
import styles from "./Navbar.module.css";

export interface NavbarLink {
  label: string;
  href: string;
}

export interface NavbarMegaMenuConfig extends NavbarMegaMenuProps {
  /** href del enlace de `links` que abre el mega menú. */
  triggerHref: string;
}

export interface NavbarProps {
  links: NavbarLink[];
  megaMenu: NavbarMegaMenuConfig;
  cart: { label: string; count: number; onClick: () => void };
  cta: { label: string; href: string };
  pathname: string;
  homeHref: string;
  logoSrc?: string;
  /** true: el tema claro/oscuro sigue a la sección visible (home y servicios). false: siempre claro fuera de la home. */
  adaptiveTheme?: boolean;
}

/** Debe coincidir con el breakpoint de Navbar.module.css */
const DESKTOP_QUERY = "(min-width: 1181px)";

const isActive = (pathname: string, href: string) => {
  if (href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
};

/**
 * Organismo presentacional. Recibe enlaces, CTA y ruta por props.
 * Estado local solo de UI (scroll, menú móvil, tema claro/oscuro según sección).
 */
export const Navbar = ({ links, megaMenu, cart, cta, pathname, homeHref, logoSrc = "/dg_logo@2x.webp", adaptiveTheme = false }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  // El menú móvil se cierra solo al cambiar de ruta: se guarda en qué ruta se abrió.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const isMenuOpen = menuOpenPath === pathname;
  // Mega menú: igual que el móvil, se recuerda en qué ruta se abrió.
  const [megaOpenPath, setMegaOpenPath] = useState<string | null>(null);
  const isMegaOpen = megaOpenPath === pathname;
  const megaItemRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const pointerType = useRef("");

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpenPath(pathname);
  };
  const closeMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpenPath(null);
  };
  // Pequeña espera para poder mover el puntero en diagonal hacia el panel.
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpenPath(null), 180);
  };

  useEffect(() => {
    if (!isMegaOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMegaOpenPath(null);
      megaItemRef.current?.querySelector("button")?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!megaItemRef.current?.contains(e.target as Node)) setMegaOpenPath(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMegaOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Fuera de la home la barra es siempre clara; en la home depende de la sección visible.
  const [sectionLight, setSectionLight] = useState(false);
  const isNavLight = (!adaptiveTheme && pathname !== "/") || sectionLight;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cambia el tema de la barra según la sección visible
  useEffect(() => {
    const lightSections = Array.from(
      document.querySelectorAll(
        ".section-light, .section-light-alt, .section-premium-white, .trust-bar-wrapper, .brands, .solutions, .how-we-work, .contact-bubbles-section"
      )
    );
    const darkSections = Array.from(
      document.querySelectorAll(".hero, .section-dark, .section-black, .section-dark-premium, .applications, .faq, .why-us, footer")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (lightSections.includes(entry.target)) setSectionLight(false);
          else if (darkSections.includes(entry.target)) setSectionLight(true);
        });
      },
      { rootMargin: "-70px 0px -50% 0px", threshold: 0 }
    );

    [...lightSections, ...darkSections].forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""} ${isNavLight ? styles.navLight : ""}`}>
      <div className={styles.navContainer}>
        <a href={homeHref} className={styles.logo}>
          <Image src={logoSrc} alt="DG AUDIOSOUND Logo" width={105} height={105} className={styles.logoImg} priority />
        </a>

        <nav
          className={`${styles.navMenu} ${isMenuOpen ? styles.open : ""}`}
          onClick={(e) => {
            // Cierra los menús al elegir un enlace (también los que solo cambian el hash)
            if (!(e.target as HTMLElement).closest("a")) return;
            setMenuOpenPath(null);
            closeMega();
          }}
        >
          <ul className={styles.navList}>
            {links.map((link) =>
              link.href === megaMenu.triggerHref ? (
                <li
                  key={link.href}
                  ref={megaItemRef}
                  className={`${styles.navItem} ${styles.megaItem} ${isMegaOpen ? styles.megaOpen : ""}`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && window.matchMedia(DESKTOP_QUERY).matches && openMega()}
                  onPointerLeave={(e) => e.pointerType === "mouse" && window.matchMedia(DESKTOP_QUERY).matches && closeMegaSoon()}
                  onBlur={(e) => {
                    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) closeMega();
                  }}
                >
                  <button
                    type="button"
                    className={`${styles.navLink} ${megaMenu.groups.some((g) => isActive(pathname, g.href)) ? styles.active : ""}`}
                    aria-expanded={isMegaOpen}
                    aria-controls="navbar-mega-menu"
                    onPointerDown={(e) => {
                      pointerType.current = e.pointerType;
                    }}
                    onClick={(e) => {
                      // Con ratón en escritorio ya se abrió al pasar por encima: el clic no debe cerrarlo.
                      const hovered = e.detail > 0 && pointerType.current === "mouse" && window.matchMedia(DESKTOP_QUERY).matches;
                      if (isMegaOpen && !hovered) closeMega();
                      else openMega();
                    }}
                  >
                    {link.label}
                    <ChevronDown size={15} className={styles.chevron} aria-hidden="true" />
                  </button>
                  <div id="navbar-mega-menu" className={styles.megaPanel}>
                    <NavbarMegaMenu groups={megaMenu.groups} summary={megaMenu.summary} directory={megaMenu.directory} />
                  </div>
                </li>
              ) : (
                <li key={link.href} className={styles.navItem}>
                  <AppLink
                    href={link.href}
                    className={`${styles.navLink} ${isActive(pathname, link.href) ? styles.active : ""}`}
                  >
                    {link.label}
                  </AppLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cartButton}
            onClick={cart.onClick}
            aria-label={cart.count > 0 ? `${cart.label} (${cart.count})` : cart.label}
          >
            <ShoppingBag size={17} aria-hidden="true" />
            <span className={styles.cartLabel}>{cart.label}</span>
            {cart.count > 0 && <span className={styles.cartCount}>{cart.count}</span>}
          </button>
          <a href={cta.href} target="_blank" rel="noopener noreferrer" className={styles.navCta}>
            <MessageCircle size={17} aria-hidden="true" />
            {cta.label}
          </a>

          <button
            type="button"
            className={styles.hamburger}
            aria-label="Abrir menú"
            aria-expanded={isMenuOpen}
            onClick={() => {
              closeMega();
              setMenuOpenPath(isMenuOpen ? null : pathname);
            }}
          >
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
            <span className={styles.bar}></span>
          </button>
        </div>
      </div>
    </header>
  );
};
