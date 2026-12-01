import React from "react";
import { AppLink } from "@/components/atoms/AppLink";
import styles from "./NavbarMegaMenu.module.css";

export interface MegaMenuGroup {
  title: string;
  href: string;
  links: { label: string; href: string }[];
}

export interface NavbarMegaMenuProps {
  groups: MegaMenuGroup[];
  summary: string;
  directory: { label: string; href: string };
}

/** Organismo presentacional: columnas numeradas por especialidad y pie con el directorio. */
export const NavbarMegaMenu = ({ groups, summary, directory }: NavbarMegaMenuProps) => (
  <div className={styles.menu}>
    <div className={styles.columns}>
      {groups.map((group, i) => (
        <div key={group.href}>
          <AppLink href={group.href} className={styles.title}>
            <span className={styles.number}>{String(i + 1).padStart(2, "0")}</span>
            {group.title}
          </AppLink>
          <ul className={styles.list}>
            {group.links.map((l) => (
              <li key={l.href}>
                <AppLink href={l.href} className={styles.link}>{l.label}</AppLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className={styles.foot}>
      <span>{summary}</span>
      <AppLink href={directory.href} className={styles.directory}>{directory.label} →</AppLink>
    </div>
  </div>
);
