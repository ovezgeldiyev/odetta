"use client";
import React, { MouseEvent, useEffect, useRef, useState } from "react";
import styles from "./header.module.scss";
import Image from "next/image";
import logo from "@/assets/images/logo.svg";
import bg from "@/assets/images/header/bg.webp";

import classNames from "classnames";
import Link from "next/link";
import { CustomButton } from "../custom-button";
import { startLenis, stopLenis } from "@/lenis-provider";
const Header = () => {
  const [menu, setMenu] = useState(false);
  const [sticky, setSticky] = useState(false);
  const header = useRef(null);
  useEffect(() => {
    const scrollFunc = () => {
      if (window.scrollY >= 200) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };
    window.addEventListener("scroll", scrollFunc);
    return () => {
      window.removeEventListener("scroll", scrollFunc);
    };
  }, []);
  useEffect(() => {
    if (menu) {
      document.body.classList.add("no-scoll");
      stopLenis();
    } else {
      document.body.classList.remove("no-scoll");
      startLenis();
    }
  }, [menu]);
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);

    document.body.classList.remove("no-scoll");
  }, []);
  const closeFunc = (e: MouseEvent<HTMLButtonElement | HTMLDivElement>) => {
    if (e.currentTarget === e.target) setMenu(false);
  };
  return (
    <header
      className={classNames(styles["header"], {
        [styles.sticky]: sticky,
        [styles.active]: menu,
      })}
      ref={header}
    >
      <div className="auto__container">
        <div className={styles["header__inner"]}>
          <Link href={"/"}
            className={styles["header__inner-logo"]}
            aria-label="go to section"
          >
            <Image src={logo} alt="Logo" />
          </Link>
          <nav
            className={classNames(styles["nav"], {
              [styles.active]: menu,
            })}
            onClick={closeFunc}
          >
            <div className={styles["nav__inner-bg"]}>
              <Image src={bg} alt="bg" />
            </div>
            <div className={styles["nav__inner"]}>
              <Link
                href="/"
                className={styles["nav__inner-logo"]}
                aria-label="go to section"
              >
                <Image src={logo} alt="Logo" />
              </Link>
              <ul className={styles["nav__inner-links"]}>
                <li>
                  <Link
                    aria-label="Why Odetta247?"
                    onClick={() => setMenu(false)}
                    href="#why"
                  >
                    Why Odetta247?
                  </Link>
                </li>
                <li>
                  <Link
                    aria-label="Solutions"
                    onClick={() => setMenu(false)}
                    href="#solutions"
                  >
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link
                    aria-label="Services"
                    onClick={() => setMenu(false)}
                    href="#services"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    aria-label="Further support"
                    onClick={() => setMenu(false)}
                    href="#support"
                  >
                    Further support
                  </Link>
                </li>
              </ul>
              <div className={styles["nav__inner-foot"]}>
                <CustomButton
                  title="Get in touch"
                  onClick={() => setMenu(false)}
                  href="#contact"
                  ariaLabel="Get in touch"
                  styleType={"primary"}
                />
                <div className={styles["nav__inner-contact"]}>
                  <a href="mailto:enquiries@odetta247.com">
                    enquiries@odetta247.com
                  </a>
                  <a href="tel:0800 824 7011">0800 824 7011</a>
                </div>
              </div>
            </div>
          </nav>
          <div className={styles["header__inner-buttons"]}>
            <CustomButton
              title="Get in touch"
              onClick={() => setMenu(false)}
              href="#contact"
              ariaLabel="Get in touch"
              styleType={"primary"}
            />
            <div
              className={classNames(styles["burger"], {
                [styles.active]: menu,
              })}
              onClick={() => {
                setMenu(!menu);
              }}
            >
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export { Header };
