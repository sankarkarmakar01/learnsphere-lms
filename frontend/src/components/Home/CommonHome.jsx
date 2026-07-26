import React from "react";
import Hero from "./Hero";
import OurSuccess from "./OurSuccess";
import CloudSoftware from "./CloudSoftware";
import WhatIsSection from "./WhatIsSection";
import OurFeatures from "./OurFeatures";
import Testimonials from "./Testimonials";
import LatestNews from "./LatestNews";
import Footer from "../Footer";

const CommonHome = () => {
  return (
    <>
      <main>
        <Hero />
        <OurSuccess />
        <CloudSoftware />
        <WhatIsSection />
        <OurFeatures />
        <Testimonials />
        <LatestNews />
      </main>
      <Footer />
    </>
  );
};

export default CommonHome;
