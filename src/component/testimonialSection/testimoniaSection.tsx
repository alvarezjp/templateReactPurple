import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom:any) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: custom }
  })
};

const testimonials = [
  {
    author: "Sabo Masties",
    role: "Founder @ Rolex",
    image: "/assets/testimonials/author-01.jpg",
    stars: 5,
    text: "“Our members are so impressed. It's intuitive. It's clean. It's distraction free. If you're building a community.’’"
  },
  {
    author: "Musharof Chowdhury",
    role: "Founder @ Ayro UI",
    image: "/assets/testimonials/author-02.jpg",
    stars: 5,
    text: "“Our members are so impressed. It's intuitive. It's clean. It's distraction free. If you're building a community.’’"
  },
  {
    author: "William Smith",
    role: "Founder @ Trorex",
    image: "/assets/testimonials/author-03.jpg",
    stars: 5,
    text: "“Our members are so impressed. It's intuitive. It's clean. It's distraction free. If you're building a community.’’"
  }
];

const TestimonialSection = () => (
  <section
    id="testimonials"
    className="overflow-hidden bg-gray-1 py-20 dark:bg-dark-2 md:py-[120px]"
  >
    <div className="container mx-auto">
      <div className="-mx-4 flex flex-wrap justify-center">
        <div className="w-full px-4">
          <motion.div
            className="mx-auto mb-[60px] max-w-[485px] text-center"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <span className="mb-2 block text-lg font-semibold text-primary">
              Testimonials
            </span>
            <h2 className="mb-3 text-3xl font-bold leading-[1.2] text-dark dark:text-white sm:text-4xl md:text-[40px]">
              What our Clients Say
            </h2>
            <p className="text-base text-body-color dark:text-dark-6">
              There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.
            </p>
          </motion.div>
        </div>
      </div>
      <div className="-m-5 flex flex-wrap justify-center">
        {testimonials.map((t, idx) => (
          <div key={t.author} className="w-full px-4 md:w-1/2 lg:w-1/3">
            <motion.div
              className="rounded-xl bg-white px-4 py-[30px] shadow-testimonial dark:bg-dark sm:px-[30px] mb-8"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.15 + idx * 0.05}
            >
              <div className="mb-[18px] flex items-center gap-[2px]">
                {[...Array(t.stars)].map((_, i) => (
                  <img
                    key={i}
                    src="/assets/testimonials/icon-star.svg"
                    alt="star icon"
                  />
                ))}
              </div>
              <p className="mb-6 text-base text-body-color dark:text-dark-6">
                {t.text}
              </p>
              <a href="#" className="flex items-center gap-4">
                <div className="h-[50px] w-[50px] overflow-hidden rounded-full">
                  <img
                    src={t.image}
                    alt="author"
                    className="h-[50px] w-[50px] overflow-hidden rounded-full"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-dark dark:text-white">
                    {t.author}
                  </h3>
                  <p className="text-xs text-body-secondary">{t.role}</p>
                </div>
              </a>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialSection;