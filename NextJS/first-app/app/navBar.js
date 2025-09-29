"use client";
import Link from "next/link";
import styles from "./navBar.module.css";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gymlogo from "@/public/images/Gym-PNG-Photo.png";

const NavBar = () => {
  const path = usePathname();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        <Image src={gymlogo} alt="Gym official logo" />
      </Link>
      <nav className={styles.nav}>
        <ul>
          <li>
            <Link
              href="/book"
              className={path.startsWith("/book") ? styles.active : undefined}
            >
              Book a Class
            </Link>
          </li>
          <li>
            <Link
              href="/download"
              className={
                path.startsWith("/download") ? styles.active : undefined
              }
            >
              Download App
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default NavBar;
