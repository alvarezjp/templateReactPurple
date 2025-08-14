import React, { useEffect, useState } from "react";

const ButtonUp: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return visible ? (
    <button
      aria-label="Back to top"
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-[999] h-10 w-10 items-center justify-center rounded-md bg-primary text-white shadow-md transition duration-300 ease-in-out hover:bg-dark flex"
    >
      <span className="mt-[6px] h-3 w-3 rotate-45 border-l border-t border-white"></span>
    </button>
  ) : null;
};

export default ButtonUp;