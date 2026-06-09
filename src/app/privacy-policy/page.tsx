import React from "react";
import styles from "./privacy-policy.module.scss";
import bg from "@/assets/images/privacy/bg.webp";
import Image from "next/image";
import Link from "next/link";

type Props = {};

const Privacy = (props: Props) => {
  return (
    <div className="wrapper">
      <div className={styles["policy"]}>
        <div className={styles["policy__bg"]}>
          <Image src={bg} alt="image" />
        </div>
        <div className="auto__container">
          <div className={styles["policy__inner"]}>
            <div className={styles["policy__inner-title"]}>
              <h1>Privacy policy</h1>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>1. Introduction</h5>
              <p>
                Odetta247 ("we", "our", "us") respects your privacy and is
                committed to protecting your personal data. This privacy policy
                explains how we collect, use, disclose, and safeguard your
                information when you visit our website odetta247.com.
              </p>
              <p>
                We comply with the Data Protection Act 2018 and the UK General
                Data Protection Regulation (UK GDPR).
              </p>
              <p>
                It is important that you read this policy carefully so that you
                are fully informed about how and why we are using your data.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>2. Who we are</h5>
              <p>
                Odetta247 is the data controller responsible for your personal
                data collected via this website. Our email is{" "}
                <a href="mailto:enquiries@odetta247.com">
                  enquiries@odetta247.com
                </a>{" "}
                and our address is 126 East Ferry Road, Canary Wharf, London,
                E14 9FP.
              </p>
              <p>
                If you have any questions about this privacy policy or our data
                practices, please contact us using the details above.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>3. Information we collect</h5>
              <p>
                When you interact with us through our website, we collect and
                process the following categories of personal data:
              </p>
              <ul>
                <li>Identity Information: Your full name</li>
                <li>
                  Contact Information: Company name, phone number, email address
                </li>
                <li>
                  Communications data: The contents of your message and any
                  other information you provide
                </li>
              </ul>
              <p>
                We do not collect any special category (sensitive) data via our
                website.
              </p>
              <p>We do not knowingly collect data relating to children.</p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>4. How we collect your information</h5>
              <p>We collect your data through:</p>
              <ul>
                <li>
                  Direct interactions: When you fill in the contact form on our
                  website or correspond with us by email or telephone.
                </li>
                <li>
                  Automated technologies: We may collect technical information
                  about your device and browsing actions through cookies
                  (minimal usage).
                </li>
              </ul>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>5. How we use your information</h5>
              <p>
                We will only use your personal data when legally permitted. Most
                commonly, we will use your information to:
              </p>
              <ul>
                <li>Respond to your enquiries and requests</li>
                <li>Communicate with you</li>
                <li>Manage and improve our website</li>
                <li>Maintain internal records for administration</li>
              </ul>
              <p>
                We will not use your personal data for unsolicited marketing
                purposes without your explicit consent.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>6. Legal basis for processing</h5>
              <p>
                We rely on the following lawful bases to process your personal
                data:
              </p>
              <ul>
                <li>
                  {" "}
                  <b>Consent:</b> When you provide your data via the contact
                  form.
                </li>
                <li>
                  {" "}
                  <b>Legitimate interests:</b> To enable us to respond to your
                  requests and manage our communications efficiently.
                </li>
                <li>
                  {" "}
                  <b>Compliance with legal obligations:</b> Where required by
                  law.
                </li>
                <li>Maintain internal records for administration</li>
              </ul>
              <p>You have the right to withdraw your consent at any time.</p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>7. Data sharing and disclosure</h5>
              <p>We may share your personal data with:</p>
              <ul>
                <li>
                  <b>Service providers</b> who perform services on our behalf
                  (e.g. website hosting, IT support), under strict
                  confidentiality obligations.
                </li>
                <li>
                  <b>Professional advisers</b> such as lawyers, accountants, or
                  auditors.
                </li>
                <li>
                  <b>Governmental authorities</b> where required by law or
                  regulation.
                </li>
              </ul>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>8. International transfers</h5>
              <p>
                Where personal data is transferred outside the United Kingdom,
                we ensure appropriate safeguards are in place, such as Standard
                Contractual Clauses or adequacy decisions recognised by the UK
                Government.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>9. Data retention</h5>
              <p>
                We retain your personal data only for as long as necessary to
                fulfil the purposes we collected it for, including satisfying
                any legal, accounting, or reporting requirements. Typically:
              </p>
              <ul>
                <li>
                  <b> Enquiries:</b> retained for up to 12 months unless further
                  communication justifies longer storage.
                </li>
                <li>
                  <b>Legal records:</b> retained as required by applicable laws.
                </li>
              </ul>
              <p>
                You can request details of our retention periods specific to
                your personal data.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>10. Data retention</h5>
              <p>
                We have implemented appropriate technical and organisational
                security measures to protect your personal data against
                accidental or unlawful destruction, loss, alteration,
                unauthorised disclosure, or access. Measures include:
              </p>
              <ul>
                <li>Secure servers</li>
                <li>Limited access to personal data</li>
                <li>Encryption and access controls where appropriate</li>
              </ul>
              <p>
                Despite these safeguards, no online service can be completely
                secure; please take your own precautions as well.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>11. Data retention</h5>
              <p>Under the UK GDPR, you have the following rights:</p>
              <ul>
                <li>
                  <b>Right to access:</b> Request a copy of your personal data.
                </li>
                <li>
                  <b>Right to rectification:</b> Request correction of
                  incomplete or inaccurate data.
                </li>
                <li>
                  <b>Right to erasure</b> ("right to be forgotten"): Request
                  deletion of your data.
                </li>
                <li>
                  <b>Right to restrict processing:</b> Request restriction of
                  processing your data.
                </li>
                <li>
                  <b>Right to data portability:</b> Receive your data in a
                  structured, commonly used format.
                </li>
                <li>
                  <b>Right to object: </b> Object to processing based on
                  legitimate interests.
                </li>
                <li>
                  <b>Right to withdraw consent: </b> Where consent is the lawful
                  basis, you can withdraw it at any time.
                </li>
              </ul>
              <p>
                To exercise your rights, please contact us at{" "}
                <a href="mailto:enquiries@odetta247.com">
                  {" "}
                  enquiries@odetta247.com
                </a>
                .
              </p>
              <p>
                You also have the right to lodge a complaint with the UK’s
                supervisory authority: Information Commissioner's Office (ICO).
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>12. Cookies and tracking technologies</h5>
              <p>
                Our website uses minimal cookies necessary for basic operation.
              </p>
              <p>We do not use tracking, advertising, or profiling cookies.</p>
              <p>
                You can set your browser to refuse all or some browser cookies
                or alert you when websites set cookies. However, some parts of
                the website may not function properly without cookies.
              </p>
              <p>
                For further details, please refer to our{" "}
                <Link href="/cookie-policy">cookie policy</Link>.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>13. Third-party links</h5>
              <p>
                Our website may include links to third-party websites. We are
                not responsible for the privacy practices of such third parties
                and encourage you to read their own privacy policies.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>14. Changes to this privacy policy</h5>
              <p>
                We reserve the right to update this privacy policy at any time.
                We encourage you to review it regularly. The updated version
                will be indicated by an updated “Last updated” at the bottom of
                this page.
              </p>
            </div>
            <div className={styles["policy__inner-content"]}>
              <h5>15. Contact us</h5>
              <p>
                If you have any questions about this privacy policy or how we
                handle your personal data, please contact Odetta247:
              </p>
              <p>
                <a href="mailto:enquiries@odetta247.com">
                  enquiries@odetta247.com
                </a>
              </p>
              <p>126 East Ferry Road, Canary Wharf, London, E14 9FP.</p>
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

export default Privacy;
