import React from "react";
import styles from "../home.module.scss";
import Image from "next/image";
import blur1 from "@/assets/images/contact/blur-1.webp";
import blur2 from "@/assets/images/contact/blur-2.webp";
import Link from "next/link";
import { CustomButton } from "@/components/custom-button";
import { FormField } from "@/components/form-field";
import { TextField } from "@/components/text-field";

const Contact = () => {
  return (
    <section className={styles["contact"]}>
      <div className={styles["contact__blur"]}>
        <Image src={blur1} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["contact__inner"]}>
          <div className={styles["contact__inner-content"]}>
            <h2>Contact us ✍️</h2>
            <p>
              Do you have questions about payroll, bookkeeping, self assessment
              or any of our other support services?
              <br /> <br />
              <a href="mailto:enquiries@odetta247.com">
                enquiries@odetta247.com
              </a>
              <a href="tel:0800 824 7011">0800 824 7011</a>
              <span>We look forward to hearing from you.</span>
            </p>
          </div>
          <div className={styles["contactForm"]}>
            <div className={styles["contactForm__bg"]}>
              <Image src={blur2} alt="blur" />
            </div>
            <div className={styles["contactForm__inner"]}>
              <div className={styles["contactForm__row"]}>
                <div className={styles["contactForm__input"]}>
                  <FormField
                    htmlFor="name"
                    label={"Name"}
                    required="true"
                    type="text"
                  />
                </div>
                <div className={styles["contactForm__input"]}>
                  <FormField htmlFor="company" label={"Company"} type="text" />
                </div>
                <div className={styles["contactForm__input"]}>
                  <FormField
                    htmlFor="phone"
                    label={"Phone"}
                    required="true"
                    type="text"
                  />
                </div>
                <div className={styles["contactForm__input"]}>
                  <FormField
                    htmlFor="email"
                    label={"Email"}
                    required="true"
                    type="email"
                  />
                </div>
                <div className={styles["contactForm__input"]}>
                  <TextField
                    required={true}
                    htmlFor="text"
                    label={"Message"}
                    row={4}
                  />
                </div>
              </div>
              <label className={styles["check"]}>
                <div className={styles["check__box"]}>
                  <input type="checkbox" defaultChecked />
                  <span></span>
                </div>
                <p>
                  I confirm that I have read and agree to Odetta247’s{" "}
                  <Link href="/privacy-policy">privacy policy</Link>.
                </p>
              </label>
              <CustomButton
                title="Send message"
                ariaLabel="Send message"
                styleType={"primary"}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
