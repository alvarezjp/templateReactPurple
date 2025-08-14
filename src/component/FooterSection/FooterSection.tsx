const FooterSection: React.FC = () => (
  <footer className="relative z-10 bg-[#090E34] pt-20 lg:pt-[100px]">
    <div className="container">
      <div className="-mx-4 flex flex-wrap">
        <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-4/12 xl:w-3/12">
          <div className="mb-10 w-full">
            <a href="#" className="mb-6 inline-block max-w-[160px]">
              <img
                src="assets/images/logo/logo-white.svg"
                alt="logo"
                className="max-w-full"
              />
            </a>
            <p className="mb-8 max-w-[270px] text-base text-gray-7">
              We create digital experiences for brands and companies by using technology.
            </p>
            <div className="-mx-3 flex items-center">
              {["facebook", "twitter", "instagram", "linkedin"].map((icon) => (
                <a key={icon} href="#" className="px-3 text-gray-7 hover:text-white">
                  {/* Puedes reemplazar estos SVGs por tus propios íconos */}
                  <span className="sr-only">{icon}</span>
                  <svg width="22" height="22" className="fill-current">
                    <circle cx="11" cy="11" r="10" fill="currentColor" opacity="0.1" />
                    <text x="50%" y="55%" textAnchor="middle" fontSize="10" fill="currentColor">{icon[0].toUpperCase()}</text>
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
          <div className="mb-10 w-full">
            <h4 className="mb-9 text-lg font-semibold text-white">About Us</h4>
            <ul>
              {["Home", "Features", "About", "Testimonial"].map((item) => (
                <li key={item}>
                  <a href="#" className="mb-3 inline-block text-base text-gray-7 hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12 xl:w-2/12">
          <div className="mb-10 w-full">
            <h4 className="mb-9 text-lg font-semibold text-white">Features</h4>
            <ul>
              {["How it works", "Privacy policy", "Terms of Service", "Refund policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="mb-3 inline-block text-base text-gray-7 hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12 xl:w-2/12">
          <div className="mb-10 w-full">
            <h4 className="mb-9 text-lg font-semibold text-white">Our Products</h4>
            <ul>
              {["LineIcons", "Ecommerce HTML", "TailAdmin", "PlainAdmin"].map((item) => (
                <li key={item}>
                  <a href="#" className="mb-3 inline-block text-base text-gray-7 hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="w-full px-4 md:w-2/3 lg:w-6/12 xl:w-3/12">
          <div className="mb-10 w-full">
            <h4 className="mb-9 text-lg font-semibold text-white">Latest blog</h4>
            <div className="flex flex-col gap-8">
              <a href="#" className="group flex items-center gap-[22px]">
                <div className="overflow-hidden rounded">
                  <img src="/assets/blog/blog-footer-01.jpg" alt="blog" />
                </div>
                <span className="max-w-[180px] text-base text-gray-7 group-hover:text-white">
                  I think really important to design with...
                </span>
              </a>
              <a href="#" className="group flex items-center gap-[22px]">
                <div className="overflow-hidden rounded">
                  <img src="/assets/blog/blog-footer-02.jpg" alt="blog" />
                </div>
                <span className="max-w-[180px] text-base text-gray-7 group-hover:text-white">
                  Recognizing the need is the primary...
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="mt-12 border-t border-[#8890A4] border-opacity-40 py-8 lg:mt-[60px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4 md:w-2/3 lg:w-1/2">
            <div className="my-1">
              <div className="-mx-3 flex items-center justify-center md:justify-start">
                {["Privacy policy", "Legal notice", "Terms of service"].map((item) => (
                  <a key={item} href="#" className="px-3 text-base text-gray-7 hover:text-white hover:underline">
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="w-full px-4 md:w-1/3 lg:w-1/2">
            <div className="my-1 flex justify-center md:justify-end">
              <p className="text-base text-gray-7">
                Designed and Developed by{" "}
                <a
                  href="https://tailgrids.com"
                  rel="nofollow noopner"
                  target="_blank"
                  className="text-gray-1 hover:underline"
                >
                  TailGrids and UIdeck
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Decorativos SVG/IMG */}
    <span className="absolute left-0 top-0 z-[-1]">
      <img src="/assets/footer/shape-1.svg" alt="Una imagen" />
    </span>
    <span className="absolute bottom-0 right-0 z-[-1]">
      <img src="/assets/footer/shape-3.svg" alt="" />
    </span>
    <span className="absolute right-0 top-0 z-[-1]">
      <svg
        width="102"
        height="102"
        viewBox="0 0 102 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ...SVG decorativo... */}
        <circle cx="51" cy="51" r="50" fill="white" opacity="0.08" />
      </svg>
    </span>
  </footer>
);

export default FooterSection;
