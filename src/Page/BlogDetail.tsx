import React, { useState } from "react";

const BlogDetail: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterMsg("¡Suscripción exitosa!");
    setNewsletterEmail("");
    setTimeout(() => setNewsletterMsg(""), 3000);
  };

  return (
    <section className="pb-10 pt-20 dark:bg-dark lg:pb-20 lg:pt-[120px]">
      <div className="container">
        <div className="flex flex-wrap justify-center -mx-4">
          <div className="w-full px-4">
            <div className="relative z-20 mb-[50px] h-[300px] overflow-hidden rounded-[5px] md:h-[400px] lg:h-[500px]">
              <img
                src="/assets/blog/blog-details-01.jpg"
                alt="image"
                className="object-cover object-center w-full h-full"
              />
              <div className="absolute top-0 left-0 z-10 flex items-end w-full h-full bg-gradient-to-t from-dark-700 to-transparent">
                <div className="flex flex-wrap items-center p-4 pb-4 sm:px-8">
                  <div className="flex items-center mb-4 mr-5 md:mr-10">
                    <div className="w-10 h-10 mr-4 overflow-hidden rounded-full">
                      <img
                        src="/assets/blog/author-01.png"
                        alt="author"
                        className="w-full"
                      />
                    </div>
                    <p className="text-base font-medium text-white">
                      By{" "}
                      <a
                        href="#"
                        className="text-white hover:opacity-70"
                      >
                        Samuyl Joshi
                      </a>
                    </p>
                  </div>
                  <div className="flex items-center mb-4">
                    <p className="flex items-center mr-5 text-sm font-medium text-white md:mr-6">
                      <span className="mr-3">
                        {/* Calendar SVG */}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M13.9998 2.6499H12.6998V2.0999C12.6998 1.7999 12.4498 1.5249 12.1248 1.5249C11.7998 1.5249 11.5498 1.7749 11.5498 2.0999V2.6499H4.4248V2.0999C4.4248 1.7999 4.1748 1.5249 3.8498 1.5249C3.5248 1.5249 3.2748 1.7749 3.2748 2.0999V2.6499H1.9998C1.1498 2.6499 0.424805 3.3499 0.424805 4.2249V12.9249C0.424805 13.7749 1.1248 14.4999 1.9998 14.4999H13.9998C14.8498 14.4999 15.5748 13.7999 15.5748 12.9249V4.1999C15.5748 3.3499 14.8498 2.6499 13.9998 2.6499Z" />
                        </svg>
                      </span>
                      26 Feb 2023
                    </p>
                    <p className="flex items-center mr-5 text-sm font-medium text-white md:mr-6">
                      <span className="mr-3">
                        {/* Comments SVG */}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M11.1002 4.875H4.6502C4.3502 4.875 4.0752 5.125 4.0752 5.45C4.0752 5.775 4.3252 6.025 4.6502 6.025H11.1252C11.4252 6.025 11.7002 5.775 11.7002 5.45C11.7002 5.125 11.4252 4.875 11.1002 4.875Z" />
                          <path d="M9.8002 7.92505H4.6502C4.3502 7.92505 4.0752 8.17505 4.0752 8.50005C4.0752 8.82505 4.3252 9.07505 4.6502 9.07505H9.8002C10.1002 9.07505 10.3752 8.82505 10.3752 8.50005C10.3752 8.17505 10.1002 7.92505 9.8002 7.92505Z" />
                          <path d="M13.9998 1.9751H1.9998C1.1498 1.9751 0.424805 2.6751 0.424805 3.5501V12.9751C0.424805 13.3751 0.649805 13.7501 1.0248 13.9251C1.1748 14.0001 1.3248 14.0251 1.4748 14.0251C1.7248 14.0251 1.9498 13.9501 2.1498 13.7751L4.2748 12.0251H13.9998C14.8498 12.0251 15.5748 11.3251 15.5748 10.4501V3.5501C15.5748 2.6751 14.8498 1.9751 13.9998 1.9751ZM14.4498 10.4501C14.4498 10.7001 14.2498 10.9001 13.9998 10.9001H4.0748C3.9498 10.9001 3.8248 10.9501 3.7248 11.0251L1.5748 12.8001V3.5501C1.5748 3.3001 1.7748 3.1001 2.0248 3.1001H14.0248C14.2748 3.1001 14.4748 3.3001 14.4748 3.5501V10.4501H14.4498Z" />
                        </svg>
                      </span>
                      09
                    </p>
                    <p className="flex items-center text-sm font-medium text-white">
                      <span className="mr-3">
                        {/* Eye SVG */}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M7.9998 5.92505C6.8498 5.92505 5.9248 6.85005 5.9248 8.00005C5.9248 9.15005 6.8498 10.075 7.9998 10.075C9.1498 10.075 10.0748 9.15005 10.0748 8.00005C10.0748 6.85005 9.1498 5.92505 7.9998 5.92505ZM7.9998 8.95005C7.4748 8.95005 7.0498 8.52505 7.0498 8.00005C7.0498 7.47505 7.4748 7.05005 7.9998 7.05005C8.5248 7.05005 8.9498 7.47505 8.9498 8.00005C8.9498 8.52505 8.5248 8.95005 7.9998 8.95005Z" />
                          <path d="M15.3 7.1251C13.875 5.0001 11.9 2.8501 8 2.8501C4.1 2.8501 2.125 5.0001 0.7 7.1251C0.35 7.6501 0.35 8.3501 0.7 8.8751C2.125 10.9751 4.1 13.1501 8 13.1501C11.9 13.1501 13.875 10.9751 15.3 8.8751C15.65 8.3251 15.65 7.6501 15.3 7.1251ZM14.375 8.2501C12.55 10.9251 10.725 12.0251 8 12.0251C5.275 12.0251 3.45 10.9251 1.625 8.2501C1.525 8.1001 1.525 7.9001 1.625 7.7501C3.45 5.0751 5.275 3.9751 8 3.9751C10.725 3.9751 12.55 5.0751 14.375 7.7501C14.45 7.9001 14.45 8.1001 14.375 8.2501Z" />
                        </svg>
                      </span>
                      35
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap -mx-4">
              <div className="w-full px-4 lg:w-8/12">
                <div>
                  <h2 className="mb-8 text-2xl font-bold text-dark dark:text-white sm:text-3xl md:text-[35px] md:leading-[1.28]">
                    Facing a challenge is kind of a turn-on for an easy rider
                  </h2>
                  <p className="mb-6 text-base text-body-color dark:text-dark-6">
                    There's a time and place for everything… including asking
                    for reviews. For instance: you should not asking for a
                    review on your checkout page. The sole purpose of this page
                    is to guide your customer to complete their purchase, and
                    this means that the page should be as minimalist and
                    pared-down possible. You don't want to have any unnecessary
                    elements or Call To Actions.
                  </p>
                  <p className="mb-8 text-base text-body-color dark:text-dark-6">
                    There's a time and place for everything… including asking
                    for reviews. For instance: you should not asking for a
                    review on your checkout page. The sole purpose of this page
                    is to guide your customer to complete their purchase, and
                    this means that the page should be as minimalist and
                    pared-down possible. You don't want to have any unnecessary
                    elements or Call To Actions.
                  </p>
                  <h3 className="mb-6 text-2xl font-bold text-dark dark:text-white sm:text-[28px] sm:leading-[40px]">
                    Sea no quidam vulputate
                  </h3>
                  <p className="mb-10 text-base text-body-color dark:text-dark-6">
                    At quo cetero fastidii. Usu ex ornatus corpora sententiae,
                    vocibus deleniti ut nec. Ut enim eripuit eligendi est, in
                    iracundia signiferumque quo. Sed virtute suavitate
                    suscipiantur ea, dolor this can eloquentiam ei pro. Suas
                    adversarium interpretaris eu sit, eum viris impedit ne.
                    Erant appareat corrumpit ei vel.
                  </p>
                  <div className="relative z-10 mb-10 overflow-hidden rounded-[5px] bg-primary/5 px-6 py-8 text-center sm:p-10 md:px-[60px]">
                    <div className="mx-auto max-w-[530px]">
                      <span className="mb-[14px] flex justify-center text-primary">
                        {/* Quote SVG */}
                        <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
                          <path d="M13.7995 35.5781C12.937 35.5781 12.1464 35.075 11.8589 34.2844L9.48702 28.5344C6.82765 28.1031 4.45577 26.7375 2.9464 24.6531C1.36515 22.5687 0.862021 19.9812 1.5089 17.4656C2.51515 13.3687 6.75577 10.2781 11.4276 10.35C14.7339 10.4219 17.4651 11.7875 19.262 14.2312C20.987 16.675 21.4183 19.9812 20.412 23C19.4776 25.7312 18.2558 28.4625 17.1058 31.1219C16.6745 32.2 16.1714 33.2781 15.7401 34.2844C15.4526 35.075 14.662 35.5781 13.7995 35.5781ZM11.2839 13.5844C8.1214 13.5844 5.2464 15.5969 4.59952 18.2562C4.24015 19.8375 4.52765 21.4187 5.5339 22.7125C6.6839 24.2937 8.62452 25.3 10.7089 25.4437L11.7151 25.5156L13.7995 30.5469C13.8714 30.3312 14.0151 30.0437 14.087 29.8281C15.237 27.2406 16.387 24.5812 17.2495 21.9219C17.9683 19.9094 17.6808 17.6812 16.5308 16.1C15.3808 14.5187 13.5839 13.6562 11.3558 13.5844C11.3558 13.5844 11.3558 13.5844 11.2839 13.5844Z" />
                          <path d="M37.5905 35.65C36.728 35.65 35.9374 35.1469 35.6499 34.3563L33.278 28.6063C30.6187 28.175 28.2468 26.8094 26.7374 24.725C25.1562 22.6406 24.653 20.0531 25.2999 17.5375C26.3062 13.4406 30.5468 10.35 35.2187 10.4219C38.5249 10.4938 41.2562 11.8594 42.9812 14.3031C44.7062 16.7469 45.1374 20.0531 44.1312 23.0719C43.1968 25.8031 41.9749 28.5344 40.8249 31.1938C40.3937 32.2719 39.8905 33.35 39.4593 34.3563C39.2437 35.1469 38.453 35.65 37.5905 35.65ZM35.0749 13.5844C31.9124 13.5844 29.0374 15.5969 28.3905 18.2563C28.0312 19.8375 28.3187 21.4188 29.3249 22.7844C30.4749 24.3656 32.4155 25.3719 34.4999 25.5156L35.5062 25.5875L37.5905 30.6188C37.6624 30.4031 37.8062 30.1156 37.878 29.9C39.028 27.3125 40.178 24.6531 41.0405 21.9938C41.7593 19.9813 41.4718 17.7531 40.3218 16.1C39.1718 14.5188 37.3749 13.6563 35.1468 13.5844C35.1468 13.5844 35.1468 13.5844 35.0749 13.5844Z" />
                        </svg>
                      </span>
                      <p className="mb-[18px] text-base italic leading-[28px] text-dark dark:text-white">
                        A spring of truth shall flow from it: like a new star it
                        shall scatter the darkness of ignorance, and cause a
                        light heretofore unknown to shine amongst men.
                      </p>
                      <span className="text-xs italic text-body-color dark:text-dark-6">
                        “Andrio Domeco”
                      </span>
                    </div>
                  </div>
                  <h3 className="mb-6 text-2xl font-semibold text-dark dark:text-white sm:text-[28px] sm:leading-[40px]">
                    What is it with your ideas?
                  </h3>
                  <p className="mb-6 text-base text-body-color dark:text-dark-6">
                    At quo cetero fastidii. Usu ex ornatus corpora sententiae,
                    vocibus deleniti ut nec. Ut enim eripuit eligendi est, in
                    iracundia signiferumque quo. Sed virtute suavitate
                    suscipiantur ea, dolor this can eloquentiam ei pro. Suas
                    adversarium interpretaris eu sit, eum viris impedit ne.
                    Erant appareat corrumpit ei vel.
                  </p>
                  <p className="mb-10 text-base text-body-color dark:text-dark-6">
                    At quo cetero fastidii. Usu ex ornatus corpora sententiae,
                    vocibus deleniti ut nec. Ut enim eripuit eligendi est, in
                    iracundia signiferumque quo. Sed virtute suavitate
                    suscipiantur ea, dolor this can eloquentiam ei pro. Suas
                    adversarium interpretaris eu sit, eum viris impedit ne.
                    Erant appareat corrumpit ei vel.
                  </p>
                  <div className="flex flex-wrap items-center mb-12 -mx-4">
                    <div className="w-full px-4 md:w-1/2">
                      <div className="flex flex-wrap items-center gap-3 mb-8 md:mb-0">
                        {["Design", "Development", "Info"].map((tag) => (
                          <a
                            key={tag}
                            href="#"
                            className="block rounded-md bg-primary/[0.08] px-[14px] py-[5px] text-base text-dark hover:bg-primary hover:text-white dark:text-white"
                          >
                            {tag}
                          </a>
                        ))}
                      </div>
                    </div>
                    <div className="w-full px-4 md:w-1/2">
                      <div className="flex items-center md:justify-end">
                        <span className="mr-5 text-sm font-medium text-body-color dark:text-dark-6">
                          Share This Post
                        </span>
                        <div className="flex items-center gap-[10px]">
                          {/* Social icons */}
                          <a href="#"><svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="16" fill="#1877F2"/><path d="M17 15.5399V12.7518C17 11.6726 17.8954 10.7976 19 10.7976H21V7.86631L18.285 7.67682C15.9695 7.51522 14 9.30709 14 11.5753V15.5399H11V18.4712H14V24.3334H17V18.4712H20L21 15.5399H17Z" fill="white"/></svg></a>
                          <a href="#"><svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="16" fill="#55ACEE"/><path d="M24.2945 11.375C24.4059 11.2451 24.2607 11.0755 24.0958 11.1362C23.728 11.2719 23.3918 11.3614 22.8947 11.4166C23.5062 11.0761 23.7906 10.5895 24.0219 9.99339C24.0777 9.84961 23.9094 9.71915 23.7645 9.78783C23.1759 10.0669 22.5408 10.274 21.873 10.3963C21.2129 9.7421 20.272 9.33331 19.2312 9.33331C17.2325 9.33331 15.6117 10.8406 15.6117 12.6993C15.6117 12.9632 15.6441 13.2202 15.7051 13.4663C12.832 13.3324 10.2702 12.1034 8.49031 10.2188C8.36832 10.0897 8.14696 10.1068 8.071 10.2643C7.86837 10.6846 7.7554 11.1509 7.7554 11.6418C7.7554 12.8093 8.39417 13.8395 9.36518 14.4431C8.92981 14.4301 8.51344 14.3452 8.12974 14.2013C7.94292 14.1312 7.72877 14.2543 7.75387 14.4427C7.94657 15.8893 9.11775 17.0827 10.6295 17.3647C10.3259 17.442 10.0061 17.483 9.67537 17.483C9.59517 17.483 9.51567 17.4805 9.43688 17.4756C9.23641 17.4632 9.07347 17.6426 9.15942 17.8141C9.72652 18.946 10.951 19.7361 12.376 19.7607C11.1374 20.6637 9.57687 21.2017 7.88109 21.2017C7.672 21.2017 7.5823 21.4706 7.7678 21.5617C9.20049 22.266 10.832 22.6666 12.5656 22.6666C19.2231 22.6666 22.8631 17.5377 22.8631 13.0896C22.8631 12.944 22.8594 12.7984 22.8528 12.6542C23.3932 12.2911 23.8789 11.8595 24.2945 11.375Z" fill="white"/></svg></a>
                          <a href="#"><svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="16" fill="#007AB9"/><path d="M11.7836 10.1666C11.7833 10.8452 11.3716 11.4559 10.7426 11.7106C10.1137 11.9654 9.39306 11.8134 8.92059 11.3263C8.44811 10.8392 8.31813 10.1143 8.59192 9.49341C8.86572 8.87251 9.48862 8.4796 10.1669 8.49996C11.0678 8.527 11.784 9.26533 11.7836 10.1666ZM11.8336 13.0666H8.50024V23.4999H11.8336V13.0666ZM17.1003 13.0666H13.7836V23.4999H17.0669V18.0249C17.0669 14.9749 21.0419 14.6916 21.0419 18.0249V23.4999H24.3336V16.8916C24.3336 11.75 18.4503 11.9416 17.0669 14.4666L17.1003 13.0666Z" fill="white"/></svg></a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full px-4 lg:w-4/12">
                <div>
                  <div className="relative mb-12 overflow-hidden rounded-[5px] bg-primary px-11 py-[60px] text-center lg:px-8">
                    <h3 className="mb-[6px] text-[28px] font-semibold leading-[40px] text-white">
                      Join our newsletter!
                    </h3>
                    <p className="mb-5 text-base text-white">
                      Enter your email to receive our latest newsletter.
                    </p>
                    <form onSubmit={handleNewsletterSubmit}>
                      <input
                        type="email"
                        placeholder="Your email address"
                        className="mb-4 h-[50px] w-full rounded-md border border-transparent bg-white/10 text-center text-base text-white outline-none placeholder:text-white/60 focus:border-white focus-visible:shadow-none"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        required
                      />
                      <input
                        type="submit"
                        value="Subscribe Now"
                        className="mb-4 h-[50px] w-full cursor-pointer rounded-md bg-secondary text-center text-sm font-medium text-white transition duration-300 ease-in-out hover:bg-[#0BB489] hover:bg-opacity-90"
                      />
                    </form>
                    <p className="text-sm font-medium text-white">
                      Don't worry, we don't spam
                    </p>
                    {newsletterMsg && (
                      <p className="mt-2 text-green-400">{newsletterMsg}</p>
                    )}
                    {/* SVG decorativos */}
                    <span className="absolute top-0 right-0">
                      {/* ...SVG decorativo... */}
                    </span>
                    <span className="absolute bottom-0 left-0">
                      {/* ...SVG decorativo... */}
                    </span>
                  </div>
                  <div className="flex flex-wrap mb-8 -mx-4">
                    <div className="w-full px-4">
                      <h2 className="relative pb-5 text-2xl font-semibold text-dark dark:text-white sm:text-[28px]">
                        Popular Articles
                      </h2>
                      <span className="mb-10 inline-block h-[2px] w-20 bg-primary"></span>
                    </div>
                    {[
                      {
                        img: "/assets/blog/article-author-01.png",
                        title: "Create engaging online courses your student…",
                        author: "Glomiya Lucy"
                      },
                      {
                        img: "/assets/blog/article-author-02.png",
                        title: "The ultimate formula for launching online course",
                        author: "Andrio jeson"
                      },
                      {
                        img: "/assets/blog/article-author-03.png",
                        title: "50 Best web design tips & tricks that will help you",
                        author: "Samoyel Dayno"
                      },
                      {
                        img: "/assets/blog/article-author-04.png",
                        title: "The 8 best landing page builders, reviewed",
                        author: "Andrio Glori"
                      }
                    ].map((article, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center w-full pb-5 mb-5 border-b border-stroke dark:border-dark-3 ${idx === 3 ? "md:border-b-0 lg:border-0" : ""}`}
                      >
                        <div className="mr-5 h-20 w-full max-w-[80px] overflow-hidden rounded-full">
                          <img src={article.img} alt="author" className="w-full" />
                        </div>
                        <div className="w-full">
                          <h4>
                            <a
                              href="#"
                              className="inline-block mb-1 text-lg font-medium leading-snug text-dark hover:text-primary dark:text-dark-6 dark:hover:text-primary lg:text-base xl:text-lg"
                            >
                              {article.title}
                            </a>
                          </h4>
                          <p className="text-sm text-body-color dark:text-dark-6">
                            {article.author}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mb-12 overflow-hidden rounded-[5px]">
                    <img
                      src="/assets/blog/bannder-ad.png"
                      alt="banner ad"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Related Articles */}
        <div className="flex flex-wrap -mx-4">
          <div className="w-full px-4 mt-14">
            <h2 className="relative pb-5 text-2xl font-semibold text-dark dark:text-white sm:text-[36px]">
              Related Articles
            </h2>
            <span className="mb-10 inline-block h-[2px] w-20 bg-primary"></span>
          </div>
          {[
            {
              img: "/assets/blog/blog-01.jpg",
              date: "Dec 22, 2023",
              title: "Meet AutoManage, the best AI management tools",
              desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
            },
            {
              img: "/assets/blog/blog-02.jpg",
              date: "Mar 15, 2023",
              title: "How to earn more money as a wellness coach",
              desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
            },
            {
              img: "/assets/blog/blog-03.jpg",
              date: "Jan 05, 2023",
              title: "The no-fuss guide to upselling and cross selling",
              desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
            }
          ].map((rel, idx) => (
            <div key={rel.title} className="w-full px-4 md:w-1/2 lg:w-1/3">
              <div className="mb-10 group">
                <div className="mb-8 overflow-hidden rounded-[5px]">
                  <a href="#" className="block">
                    <img
                      src={rel.img}
                      alt={rel.title}
                      className="w-full transition group-hover:rotate-6 group-hover:scale-125"
                    />
                  </a>
                </div>
                <div>
                  <span className="mb-6 inline-block rounded-[5px] bg-primary px-4 py-0.5 text-center text-xs font-medium leading-loose text-white">
                    {rel.date}
                  </span>
                  <h3>
                    <a
                      href="#"
                      className="inline-block mb-4 text-xl font-semibold text-dark hover:text-primary dark:text-white sm:text-2xl lg:text-xl xl:text-2xl"
                    >
                      {rel.title}
                    </a>
                  </h3>
                  <p className="max-w-[370px] text-base text-body-color dark:text-dark-6">
                    {rel.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogDetail;