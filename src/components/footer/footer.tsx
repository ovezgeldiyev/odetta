import React from "react";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logo.svg";
import Image from "next/image";
import { linkedin } from "@/constants/SVG";
import blur from "@/assets/images/footer/blur.webp";
import blur2 from "@/assets/images/footer/blur-2.webp";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className={styles["footer"]}>
      <div className={styles["footer__blur"]}>
        <Image src={blur} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-bg"]}>
            <Image priority={true} src={blur2} alt="blur" />
          </div>
          <Link href="/" className={styles["footer__inner-logo"]}>
            <Image priority={true} src={logo} alt="Logo" />
          </Link>
          <div className={styles["footer__inner-links"]}>
            <div className={styles["footer__inner-col"]}>
              <div className={styles["footer__inner-title"]}>Contact</div>
              <a href="mailto:enquiries@odetta247.com" aria-label="Link">
                enquiries@odetta247.com
              </a>
              <a href="tel:0800 824 7011" aria-label="Link">
                0800 824 7011
              </a>
              <a href="https://www.linkedin.com/company/odetta247-limited/" target="_blank" aria-label="Link" className={styles["social"]}>
                {linkedin}
              </a>
            </div>
            <div className={styles["footer__inner-col"]}>
              <div className={styles["footer__inner-title"]}>Address</div>
              <p>
                126 East Ferry Road <br />
                Canary Wharf <br />
                London <br />
                E14 9FP
              </p>
            </div>
            <div className={styles["footer__inner-col"]}>
              <div className={styles["footer__inner-title"]}>Odetta247</div>
              <a href="#why" aria-label="Link">
                Why Odetta247?
              </a>
              <a href="#solutions" aria-label="Link">
                Solutions
              </a>
              <a href="#services" aria-label="Link">
                Services
              </a>
              <a href="#support" aria-label="Link">
                Further support
              </a>
            </div>
            <div className={styles["footer__inner-col"]}>
              <div className={styles["footer__inner-title"]}>Odetta247</div>
              <Link href="cookie-policy" aria-label="Link">
                Cookie policy
              </Link>
              <Link href="privacy-policy" aria-label="Link">
                Privacy policy
              </Link>
            </div>
          </div>
        </div>
        <div className={styles["copy"]}>
          <p>© 2025 Odetta247 Limited. All rights reserved</p>
          <p>
            <b>Registered in England and Wales: 12305624</b>
            <span>|</span>{" "}
            <b>
              Registered Ofﬁce: 126 East Ferry Road, Canary Wharf, London, E14
              9FP
            </b>
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };
