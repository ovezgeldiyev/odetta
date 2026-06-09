"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { Navigation, EffectFade, Autoplay, Pagination } from "swiper/modules";

import React, { useEffect, useRef, useState } from "react";
import styles from "../home.module.scss";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { arrowRight } from "@/constants/SVG";
import blur1 from "@/assets/images/benefit/blur-1.webp";
import blur2 from "@/assets/images/benefit/blur-2.webp";
import image1 from "@/assets/images/choice/1.webp";
import image2 from "@/assets/images/choice/2.webp";
import image3 from "@/assets/images/choice/3.webp";
import { CustomButton } from "@/components/custom-button";
import { Swiper, SwiperSlide } from "swiper/react";

const tabs = [
  {
    id: 0,
    title: "PAYE",
    image: image1,
    link: "/",
    text: "At Odetta247, we simplify PAYE for your business by handling every aspect of payroll with precision and care. Our team sets up and manages PAYE schemes, ensures accurate tax and NI deductions, and handles timely submissions to HMRC to help you avoid penalties. With expert advice on tax codes and payroll queries, you can trust Odetta247 to keep your PAYE fully compliant so you can focus on growing your business.",
  },
  {
    id: 1,
    title: "Self employed and SA returns",
    image: image2,
    link: "/",
    text: "Talk to us today if you require some help with your self assessment tax return. Our knowledgeable team are able to assist with this to ensure you have declared everything you need to ensuring you are fully compliant with HMRC.",
  },
  {
    id: 2,
    title: "Additional services",
    image: image3,
    link: "/",
    text: "At Odetta247, we go beyond payroll. Our bookkeeping and back-office support services cover everything from accounts payable and receivable to vendor reconciliation and comprehensive bookkeeping. We help keep your financial records accurate and up to date, so you can maintain smooth operations and make informed business decisions.",
  },
];

interface IChoiceItem {
  id: number;
  title: string;
  image: any;
  text: string;
  link: string;
}

const Item = ({ itemData }: { itemData: IChoiceItem }) => (
  <div className={styles["choiceItem"]}>
    <div className={styles["choiceItem__image"]}>
      <Image src={itemData.image} alt="image" />
    </div>
    <div className={styles["choiceItem__content"]}>
      <h3>{itemData.title}</h3>
      <p>{itemData.text}</p>
      <CustomButton
        title="I'm interested!"
        href={itemData.link}
        ariaLabel="I'm interested!"
        styleType={"primary"}
      />
    </div>
  </div>
);

const Choice = () => {
  const [activeTab, setActiveTab] = useState(0);
  const swiperRef = useRef<any>(null);

  const [navReady, setNavReady] = useState(false);
  const paginationRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setNavReady(true);
  }, []);

  useEffect(() => {
    if (swiperRef.current) {
      const swiper = swiperRef.current;
      swiper.on("slideChange", () => {
        setActiveTab(swiper.realIndex);
      });
    }
  }, [navReady]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    if (swiperRef.current) {
      swiperRef.current.slideToLoop(index);
    }
  };

  return (
    <section className={styles["choice"]}>
      <div className={styles["benefit__blur"]}>
        <Image src={blur1} alt="blur" />
      </div>
      <div className="auto__container">
        <div className={styles["choice__inner"]}>
          <div className={styles["choice__inner-bg"]}>
            <Image src={blur2} alt="blur" />
          </div>
          <div className={styles["choice__inner-content"]}>
            <h3>Choosing what's right for you</h3>
            <div className={styles["choice__inner-col"]}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={activeTab === tab.id ? styles["active"] : ""}
                  onClick={() => handleTabClick(tab.id)}
                >
                  {arrowRight}
                  {tab.title}
                </button>
              ))}
            </div>
          </div>

          <div className={styles["choice__inner-tabs"]}>
            <AnimatePresence mode="wait">
              {tabs.map(
                (tab) =>
                  activeTab === tab.id && (
                    <motion.div
                      key={tab.id}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className={styles["choiceItem"]}
                    >
                      <div className={styles["choiceItem__bg"]}>
                        <Image src={tab.image} alt={tab.title} />
                      </div>
                      <div className={styles["choiceItem__content"]}>
                        <h3>{tab.title}</h3>
                        <p>{tab.text}</p>
                        <CustomButton
                          title="I'm interested!"
                          href={tab.link}
                          ariaLabel="I'm interested!"
                          styleType={"primary"}
                        />
                      </div>
                    </motion.div>
                  )
              )}
            </AnimatePresence>
          </div>

          <div className={styles["choice__inner-slider"]}>
            {navReady && (
              <Swiper
                modules={[Navigation, EffectFade, Autoplay, Pagination]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper;
                }}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                slidesPerView={1}
                spaceBetween={0}
                loop={true}
                speed={700}
                pagination={{
                  clickable: true,
                  el: paginationRef.current,
                }}
                className={styles["processSwiper"]}
              >
                {tabs.map((item) => (
                  <SwiperSlide key={item.id}>
                    <Item itemData={item} />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
            <div
              ref={paginationRef}
              className={styles["choice__inner-pagination"]}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choice;
