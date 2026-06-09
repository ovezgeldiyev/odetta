import React from "react";
import styles from "../home.module.scss";
import { CustomButton } from "@/components/custom-button";
import { checkIcon } from "@/constants/SVG";
import Image from "next/image";
import banner from "@/assets/images/hero/main.webp";
import bg from "@/assets/images/hero/bg.webp";
import bgMobile from "@/assets/images/hero/bgMobile.webp";
import square from "@/assets/images/hero/square.webp";

const Hero = () => {
  return (
    <section className={styles["hero"]}>
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-bg"]}>
            <picture>
              <source
                media="(max-width: 576px)"
                srcSet={bgMobile.src}
                sizes="100vw"
              />
              <Image src={bg} alt="Background image" />
            </picture>
          </div>
          <div className={styles["hero__inner-square"]}>
            <Image src={square} alt="square" />
          </div>
          <div className={styles["hero__inner-row"]}>
            <div className={styles["hero__inner-content"]}>
              <div className={styles["hero__inner-title"]}>
                <div className={styles["hero__inner-sub"]}>
                  🚀 Get onboarded today!
                </div>
                <h1>Your trusted payroll partner</h1>
                <p className="big">
                  Delivering accurate, reliable, and seamless payroll solutions
                  so you can focus on what matters.
                </p>
              </div>
              <CustomButton
                title="Learn more"
                href="/"
                ariaLabel="Learn more"
                styleType={"primary"}
              />
              <ul>
                <li>
                  {checkIcon}
                  <p>Dedicated pay query line</p>
                </li>
                <li>
                  {checkIcon}
                  <p>Payments processed in bulk by us</p>
                </li>
                <li>
                  {checkIcon}
                  <p>Fragmentation of reporting eliminated</p>
                </li>
              </ul>
            </div>

            <div className={styles["hero__inner-image"]}>
              <Image priority={true} src={banner} alt="banner" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
