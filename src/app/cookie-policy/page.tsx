import React from "react";
import styles from "./cookie-policy.module.scss";
import bg from "@/assets/images/cookie/bg.webp";
import Image from "next/image";

type Props = {};

const Cookie = (props: Props) => {
  return (
    <div className="wrapper">
      <div className={styles["policy"]}>
        <div className={styles["policy__bg"]}>
          <Image src={bg} alt="image" />
        </div>
        <div className="auto__container">
          <div className={styles["policy__inner"]}>
            <div className={styles["policy__inner-title"]}>
              <h1>Cookie policy</h1>
            </div>
            <div className={styles["policy__inner-content"]}>
              <p>
                This cookie policy explains how Odetta247 ("we", "us", "our")
                uses cookies and similar technologies on our website
                odetta247.com We use cookies to ensure the proper functioning of
                our website and to improve your experience when browsing our
                site. This policy should be read alongside our{" "}
                <a href="/privacy-policy">privacy policy</a>.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>What are cookies?</h5>
              <p>
                Cookies are pieces of information that a website transfers to
                your computer’s hard disk for record-keeping purposes. Cookies
                can make the internet more useful by storing information about
                your preferences on a particular site, such as your personal
                preference pages. The use of cookies is an industry standard,
                and most websites use them to provide useful features for their
                customers. Cookies in and of themselves do not personally
                identify users, although they do identify a user’s computer.
                Most browsers are initially set to accept cookies. If you would
                prefer, you can set yours to refuse cookies. However, you may
                not be able to take full advantage of a website if you do so.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>What types of cookies do we use?</h5>
              <p>
                We use only essential and limited functionality cookies on our
                website. Specifically:
              </p>
              <ul>
                <li>
                  Essential cookies: Necessary for basic website functionality
                  and security.
                </li>
                <li>
                  Functionality cookies: Enable basic features such as
                  remembering form inputs during your session.
                </li>
              </ul>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>Managing your cookies</h5>
              <p>You can set your browser to:</p>
              <ul>
                <li>Block all cookies</li>
                <li>Block only third-party cookies</li>
                <li>Notify you when cookies are set</li>
                <li>Delete cookies automatically when you close the browser</li>
              </ul>
              <p>
                However, if you disable or refuse cookies, some parts of our
                website may become inaccessible or not function properly.
              </p>
              <p>
                Each browser is different. Please check your browser’s "help"
                section for more information on how to manage cookies:
              </p>
              <ul>
                <li>
                  <a href="#">Google Chrome Support</a>
                </li>
                <li>
                  <a href="#">Mozilla Firefox Support</a>
                </li>
                <li>
                  <a href="#">Safari Support</a>
                </li>
                <li>
                  <a href="#">Microsoft Edge Support</a>
                </li>
              </ul>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>Changes to our cookie policy</h5>
              <p>
                We reserve the right to update this cookie policy at any time.
                We encourage you to review it regularly. The updated version
                will be indicated by an updated “Last updated” at the bottom of
                this page.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>Here to help</h5>
              <p>
                We review and update our use of cookies regularly and take your
                privacy and security very seriously. If you have any questions
                or concerns about our use of cookies, please get in touch by
                emailing
                <a href="mailto:enquiries@odetta247.com">
                  enquiries@odetta247.com
                </a>
                .
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <p>
                <b>Last updated: </b>
                01/05/2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cookie;
