import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom:any) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: custom }
  })
};

const AboutSection = () => (
  <section
    id="about"
    className="bg-gray-1 pb-8 pt-20 dark:bg-dark-2 lg:pb-[70px] lg:pt-[120px]"
  >
    <div className="container">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        custom={0.2}
      >
        <div className="-mx-4 flex flex-wrap items-center">
          <div className="w-full px-4 lg:w-1/2">
            <div className="mb-12 max-w-[540px] lg:mb-0">
              <h2 className="mb-5 text-3xl font-bold leading-tight text-dark dark:text-white sm:text-[40px] sm:leading-[1.2]">
                Brilliant Toolkit to Build Nextgen Website Faster.
              </h2>
              <p className="mb-10 text-base leading-relaxed text-body-color dark:text-dark-6">
                The main ‘thrust' is to focus on educating attendees on how to
                best protect highly vulnerable business applications with
                interactive panel discussions and roundtables led by subject
                matter experts.
                <br />
                <br />
                The main ‘thrust' is to focus on educating attendees on how to
                best protect highly vulnerable business applications with
                interactive panel.
              </p>
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-md border border-primary bg-primary px-7 py-3 text-center text-base font-medium text-white hover:border-blue-dark hover:bg-blue-dark"
              >
                Know More
              </a>
            </div>
          </div>
          <div className="w-full px-4 lg:w-1/2">
            <div className="-mx-2 flex flex-wrap sm:-mx-4 lg:-mx-2 xl:-mx-4">
              <div className="w-full px-2 sm:w-1/2 sm:px-4 lg:px-2 xl:px-4">
                <motion.div
                  className="mb-4 sm:mb-8 sm:h-[400px] md:h-[540px] lg:h-[400px] xl:h-[500px]"
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.3}
                >
                  <img
                    src="/assets/about/about-image-01.jpg"
                    alt="about image"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </div>
              <div className="w-full px-2 sm:w-1/2 sm:px-4 lg:px-2 xl:px-4">
                <motion.div
                  className="mb-4 sm:mb-8 sm:h-[220px] md:h-[346px] lg:mb-4 lg:h-[225px] xl:mb-8 xl:h-[310px]"
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.35}
                >
                  <img
                    src="/assets/about/about-image-02.jpg"
                    alt="about image"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
                <motion.div
                  className="relative z-10 mb-4 flex items-center justify-center overflow-hidden bg-primary px-6 py-12 sm:mb-8 sm:h-[160px] sm:p-5 lg:mb-4 xl:mb-8"
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  custom={0.4}
                >
                  <div>
                    <span className="block text-5xl font-extrabold text-white">
                      09
                    </span>
                    <span className="block text-base font-semibold text-white">
                      We have
                    </span>
                    <span className="block text-base font-medium text-white text-opacity-70">
                      Years of experience
                    </span>
                  </div>
                  {/* SVG decorativos opcionales */}
                  <div>
                    <span className="absolute left-0 top-0 -z-10">
                      {/* SVG decorativo */}
                    </span>
                    <span className="absolute right-0 top-0 -z-10">
                      {/* SVG decorativo */}
                    </span>
                    <span className="absolute bottom-0 right-0 -z-10">
                      {/* SVG decorativo */}
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;