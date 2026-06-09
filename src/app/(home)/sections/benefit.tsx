import React from "react";
import styles from "../home.module.scss";
import { CustomButton } from "@/components/custom-button";
import Image from "next/image";
import benefit from "@/assets/images/benefit/benefit.webp";
import blur1 from "@/assets/images/benefit/blur-1.webp";
import blur2 from "@/assets/images/benefit/blur-2.webp";

const Benefit = () => {
  return (
    <section className={styles["benefit"]}>
      <div className={styles["benefit__blur"]}>
        <Image src={blur1} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["benefit__inner"]}>
          <div className={styles["benefit__inner-bg"]}>
            <Image src={blur2} alt="blur" />
          </div>
          <div className={styles["benefit__inner-content"]}>
            <h2>
              How will Odetta247 <br /> benefit my company?
            </h2>
            <p>
              Our flexible, ready-to-go schemes cater to various client needs
              while ensuring full HMRC compliance and offering the option for
              further customisation.
            </p>
            <p>
              We can accommodate clients not using the C247 platform<sup>1</sup>
              , <br /> but recommend it for seamless integration.
            </p>
            <CustomButton
              title="Learn more"
              href="/"
              ariaLabel="Learn more"
              styleType={"primary"}
            />
            <div className={styles["benefit__inner-info"]}>
              <span> 1</span> Subscription to C247 is at an additional external
              charge
            </div>
          </div>
          <div className={styles["benefitImage"]}>
            <div className={styles["benefitImage__inner"]}>
              <Image src={benefit} alt="benefit" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefit;
