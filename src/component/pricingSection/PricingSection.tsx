import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom:any) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: custom }
  })
};

const plans = [
  {
    name: "Starter",
    price: "25.00",
    features: [
      "Up to 1 User",
      "All UI components",
      "Lifetime access",
      "Free updates"
    ],
    recommended: false
  },
  {
    name: "Basic",
    price: "59.00",
    features: [
      "Up to 1 User",
      "All UI components",
      "Lifetime access",
      "Free updates"
    ],
    recommended: true
  },
  {
    name: "Premium",
    price: "99.00",
    features: [
      "Up to 1 User",
      "All UI components",
      "Lifetime access",
      "Free updates"
    ],
    recommended: false
  }
];

const PricingSection = () => (
  <section
    id="pricing"
    className="relative z-20 overflow-hidden bg-white pb-12 pt-20 dark:bg-dark lg:pb-[90px] lg:pt-[120px]"
  >
    <div className="container mx-auto">
      <div className="-mx-4 flex flex-wrap">
        <div className="w-full px-4">
          <motion.div
            className="mx-auto mb-[60px] max-w-[510px] text-center"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <span className="mb-2 block text-lg font-semibold text-primary">
              Pricing Table
            </span>
            <h2 className="mb-3 text-3xl font-bold text-dark dark:text-white sm:text-4xl md:text-[40px] md:leading-[1.2]">
              Awesome Pricing Plan
            </h2>
            <p className="text-base text-body-color dark:text-dark-6">
              There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.
            </p>
          </motion.div>
        </div>
      </div>
      <div className="-mx-4 flex flex-wrap justify-center">
        {plans.map((plan, idx) => (
          <div key={plan.name} className="w-full px-4 md:w-1/2 lg:w-1/3">
            <motion.div
              className="relative z-10 mb-10 overflow-hidden rounded-xl bg-white px-8 py-10 shadow-pricing dark:bg-dark-2 sm:p-12 lg:px-6 lg:py-10 xl:p-14"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.15 + idx * 0.05}
            >
              {plan.recommended && (
                <p className="absolute right-[-50px] top-[60px] inline-block -rotate-90 rounded-bl-md rounded-tl-md bg-primary px-5 py-2 text-base font-medium text-white">
                  Recommended
                </p>
              )}
              <span className="mb-5 block text-xl font-medium text-dark dark:text-white">
                {plan.name}
              </span>
              <h2 className="mb-11 text-4xl font-semibold text-dark dark:text-white xl:text-[42px] xl:leading-[1.21]">
                <span className="text-xl font-medium">$</span>
                <span className="-ml-1 -tracking-[2px]">{plan.price}</span>
                <span className="text-base font-normal text-body-color dark:text-dark-6">
                  {" "}Per Month
                </span>
              </h2>
              <div className="mb-[50px]">
                <h5 className="mb-5 text-lg font-medium text-dark dark:text-white">
                  Features
                </h5>
                <div className="flex flex-col gap-[14px]">
                  {plan.features.map((feature) => (
                    <p key={feature} className="text-base text-body-color dark:text-dark-6">
                      {feature}
                    </p>
                  ))}
                </div>
              </div>
              <a
                href="#"
                className="inline-block rounded-md bg-primary px-7 py-3 text-center text-base font-medium text-white transition hover:bg-blue-dark"
              >
                Purchase Now
              </a>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;