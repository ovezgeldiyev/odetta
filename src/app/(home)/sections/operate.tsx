import React, { ReactNode } from "react";
import styles from "../home.module.scss";
import { motion } from "framer-motion";
import { OperateList } from "@/constants/modul";
import blur1 from "@/assets/images/operate/blur-1.webp";
import Image from "next/image";

interface IHowItem {
  id: string;
  icon: ReactNode;
  title: string;
  text: string;
}
const Item = ({ itemData, index }: { itemData: IHowItem; index: number }) => {
  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className={styles["operateItem"]}
    >
      <div className={styles["operateItem__icon"]}>{itemData.icon}</div>
      <div className={styles["operateItem__title"]}>{itemData.title}</div>
      <p>{itemData.text}</p>
    </motion.div>
  );
};
const Operate = () => {
  return (
    <section className={styles["operate"]}>
      <div className={styles["operate__blur"]}>
        <Image src={blur1} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["operate__inner"]}>
          <div className={styles["operate__inner-title"]}>
            <h3>
              If you have any specific requirements 📊 which we need to
              accommodate, we can develop a solution 👩‍💻 to{" "}
              <span>work efficiently and appropriately</span> for your
              operations.
            </h3>
          </div>
          <div className={styles["operate__inner-row"]}>
            {OperateList.map((item, index) => {
              return <Item key={index} itemData={item} index={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Operate;
