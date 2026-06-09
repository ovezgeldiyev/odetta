"use client";
import React from "react";
import Hero from "./sections/hero";
import Benefit from "./sections/benefit";
import Operate from "./sections/operate";
import Choice from "./sections/choice";
import Features from "./sections/features";
import Contact from "./sections/contact";
import Process from "./sections/process";
import Marquee from "./sections/marquee";
import LenisProvider from "@/lenis-provider";

const Home = () => {
  return (
    <>
      <LenisProvider />
      <div className="wrapper">
        <Hero />
        <Marquee />
      </div>
        <div id="why" className="anchor"></div>
        <Benefit />
        <div id="solutions" className="anchor"></div>
        <Operate />
        <div id="services" className="anchor"></div>
        <Choice />
        <Process />
        <div id="support" className="anchor"></div>

        <Features />
        <div id="contact" className="anchor"></div>

        <Contact />
    </>
  );
};

export default Home;
