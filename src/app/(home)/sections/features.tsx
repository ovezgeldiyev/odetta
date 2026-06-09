import React, { ReactNode } from "react";
import styles from "../home.module.scss";
import { motion } from "framer-motion";
import { FeaturesList } from "@/constants/modul";
import Image from "next/image";
import blur1 from "@/assets/images/features/blur-1.webp";

interface IFeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}
const Item = ({
  itemData,
  index,
}: {
  itemData: IFeatureItem;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className={styles["featuresItem"]}
    >
      <div className={styles["featuresItem__icon"]}>
        <Image src={itemData.icon} alt="icon" />
      </div>
      <div className={styles["featuresItem__title"]}>{itemData.title}</div>
      <p>{itemData.text}</p>
    </motion.div>
  );
};
const Features = () => {
  return (
    <section className={styles["features"]}>
      <div className={styles["features__blur"]}>
        <Image src={blur1} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["features__inner"]}>
          <div className={styles["features__inner-title"]}>
            <h3>
              We also offer support for <span>pension</span> scheme setup 📄,
              contribution submissions, <span>HMRC</span> liability payments and
              plenty more.
            </h3>
          </div>
          <div className={styles["features__inner-row"]}>
            {FeaturesList.map((item, index) => {
              return <Item key={index} itemData={item} index={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
