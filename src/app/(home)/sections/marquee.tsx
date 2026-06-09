import React from "react";
import styles from "../home.module.scss";
import "swiper/css";

import Image from "next/image";
import { PartnersList } from "@/constants/modul";
import bg from "@/assets/images/partners/bg.webp";
import bgMobile from "@/assets/images/partners/bgMobile.webp";

interface IPartnersItem {
  id: string;
  logo: string;
  addClass?: string;
}

const Item = ({ itemData }: { itemData: IPartnersItem }) => (
  <div
    className={`${styles["marqueeItem"]} ${
      itemData.addClass ? styles[itemData.addClass] : ""
    }`}
  >
    <Image src={itemData.logo} alt="logo" />
  </div>
);

const Marquee = () => {
  const duplicatedList = [...PartnersList, ...PartnersList, ...PartnersList];
  return (
    <section className={styles["marquee"]}>
      <div className={styles["marquee__bg"]}>
        <picture>
          <source
            media="(max-width: 576px)"
            srcSet={bgMobile.src}
            sizes="100vw"
          />
          <Image src={bg} alt="Background image" />
        </picture>
      </div>
      <div className={styles["marquee__inner"]}>
        <div
          className={styles["marquee-container"]}
          style={{ overflow: "hidden", whiteSpace: "nowrap" }}
        >
          <div className={styles["marquee-content"]}>
            {duplicatedList.map((item, index) => (
              <div
                key={item.id + "-" + index}
                style={{ display: "inline-block", marginRight: "20px" }}
              >
                <Item itemData={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Marquee;
