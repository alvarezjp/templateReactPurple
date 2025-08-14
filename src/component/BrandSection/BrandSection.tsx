import React from "react";
import { motion, type Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: custom }
  })
};

interface Brand {
  name: string;
  url: string;
  img: string;
  imgDark: string;
}

const brands: Brand[] = [
  {
    name: "graygrids",
    url: "https://graygrids.com/",
    img: "/assets/brands/graygrids.svg",
    imgDark: "/assets/brands/graygrids-white.svg"
  },
  {
    name: "lineicons",
    url: "https://lineicons.com/",
    img: "/assets/brands/lineicons.svg",
    imgDark: "/assets/brands/lineicons-white.svg"
  },
  {
    name: "uideck",
    url: "https://uideck.com/",
    img: "/assets/brands/uideck.svg",
    imgDark: "/assets/brands/uideck-white.svg"
  },
  {
    name: "ayroui",
    url: "https://ayroui.com/",
    img: "/assets/brands/ayroui.svg",
    imgDark: "/assets/brands/ayroui-white.svg"
  },
  {
    name: "tailgrids",
    url: "https://tailgrids.com/",
    img: "/assets/brands/tailgrids.svg",
    imgDark: "/assets/brands/tailgrids-white.svg"
  }
];

const BrandSection: React.FC = () => (
  <section className="pb-20 dark:bg-dark">
    <div className="container px-4">
      <div className="-mx-4 flex flex-wrap items-center justify-center gap-8 xl:gap-11">
        {brands.map((brand, idx) => (
          <motion.a
            key={brand.name}
            href={brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.1 + idx * 0.05}
          >
            <img
              src={brand.img}
              alt={brand.name}
              className="dark:hidden"
            />
            <img
              src={brand.imgDark}
              alt={brand.name}
              className="hidden dark:block"
            />
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default BrandSection;