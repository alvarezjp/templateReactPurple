import React, { useEffect } from "react";

const MenuScroll: React.FC = () => {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest(".ud-menu-scroll") as HTMLAnchorElement | null;
      if (link && link.getAttribute("href")?.startsWith("#")) {
        e.preventDefault();
        const sectionId = link.getAttribute("href")!;
        const section = document.querySelector(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }
    };

    const handleScroll = () => {
      const links = document.querySelectorAll<HTMLAnchorElement>(".ud-menu-scroll");
      const scrollPos =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop;

      links.forEach((currLink) => {
        const val = currLink.getAttribute("href");
        if (!val || !val.startsWith("#")) return;
        const refElement = document.querySelector(val) as HTMLElement | null;
        if (!refElement) return;
        const scrollTopMinus = scrollPos + 73;
        if (
          refElement.offsetTop <= scrollTopMinus &&
          refElement.offsetTop + refElement.offsetHeight > scrollTopMinus
        ) {
          links.forEach((l) => l.classList.remove("active"));
          currLink.classList.add("active");
        } else {
          currLink.classList.remove("active");
        }
      });
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return null;
};

export default MenuScroll;