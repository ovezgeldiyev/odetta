"use client";

import React, { useRef, useEffect, useState } from "react";
import styles from "../home.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import Image from "next/image";
import blur1 from "@/assets/images/process/blur-1.webp";
import { ProcessList } from "@/constants/modul";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectFade, Autoplay } from "swiper/modules";
import { arrowLong } from "@/constants/SVG";

interface IProcessItem {
  id: string;
  title: string;
  name: string;
  job: string;
  logo: any;
  logoClass?: string;
}

const Item = ({ itemData }: { itemData: IProcessItem }) => (
  <div className={styles["processItem"]}>
    <div className={styles["processItem__bg"]}>
      <Image src={blur1} alt="blur" />
    </div>
    <div className={styles["processItem__title"]}>
      <h4>{itemData.title}</h4>
    </div>
    <div className={styles["processItem__row"]}>
      <div
        className={`${styles["processItem__logo"]} ${
          itemData.logoClass ? styles[itemData.logoClass] : ""
        }`}
      >
        <Image src={itemData.logo} alt={itemData.name} />
      </div>
      <div className={styles["processItem__name"]}>
        <h5>{itemData.name}</h5>
        <p>{itemData.job}</p>
      </div>
    </div>
  </div>
);

const Process = () => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const [navReady, setNavReady] = useState(false);
  useEffect(() => {
    setNavReady(true);
  }, []);

  return (
    <section className={styles["process"]}>
      <div className="auto__container">
        <div className={styles["process__inner"]}>
          <div className={styles["process__inner-buttons"]}>
            <button
              type="button"
              aria-label="previous"
              className={styles["prev"]}
              ref={prevRef}
            >
              {arrowLong}
            </button>
            <button
              type="button"
              aria-label="next"
              className={styles["next"]}
              ref={nextRef}
            >
              {arrowLong}
            </button>
          </div>

          <div className={styles["process__inner-slider"]}>
            {navReady && (
              <Swiper
                modules={[Navigation, EffectFade, Autoplay]}
                navigation={{
                  prevEl: prevRef.current,
                  nextEl: nextRef.current,
                }}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                slidesPerView={1}
                spaceBetween={0}
                loop={true}
                speed={700}
                className={styles["processSwiper"]}
              >
                {ProcessList.map((item) => (
                  <SwiperSlide key={item.id}>
                    <Item itemData={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
