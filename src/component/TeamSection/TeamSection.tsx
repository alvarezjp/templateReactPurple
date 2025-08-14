import React from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: custom }
  })
};

type SocialType = "facebook" | "twitter" | "instagram";

interface TeamMember {
  name: string;
  role: string;
  image: string;
  color: string;
  svg: React.ReactNode;
  socials: { icon: SocialType; href: string }[];
}

const team: TeamMember[] = [
  {
    name: "Melissa Tatcher",
    role: "Marketing Expert",
    image: "./assets/images/team/team-01.png",
    color: "bg-secondary",
    svg: (
      <svg width="55" height="53" viewBox="0 0 55 53" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M12.5118 3.1009C13.3681 3.1009 14.0622 2.40674 14.0622 1.55045C14.0622 0.69416 13.3681 0 12.5118 0C11.6555 0 10.9613 0.69416 10.9613 1.55045C10.9613 2.40674 11.6555 3.1009 12.5118 3.1009Z" fill="#3758F9"/>
        {/* ...más círculos... */}
      </svg>
    ),
    socials: [
      { icon: "facebook", href: "javascript:void(0)" },
      { icon: "twitter", href: "javascript:void(0)" },
      { icon: "instagram", href: "javascript:void(0)" }
    ]
  },
  {
    name: "Stuard Ferrel",
    role: "Digital Marketer",
    image: "https://cdn.tailgrids.com/1.0/assets/images/team/image-07/image-02.png",
    color: "bg-secondary",
    svg: (
      <svg width="45" height="53" viewBox="0 0 45 53" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M2.54166 3.1009C3.39795 3.1009 4.09211 2.40674 4.09211 1.55045C4.09211 0.69416 3.39795 0 2.54166 0C1.68537 0 0.991211 0.69416 0.991211 1.55045C0.991211 2.40674 1.68537 3.1009 2.54166 3.1009Z" fill="#3056D3"/>
        {/* ...más círculos... */}
      </svg>
    ),
    socials: [
      { icon: "facebook", href: "javascript:void(0)" },
      { icon: "twitter", href: "javascript:void(0)" },
      { icon: "instagram", href: "javascript:void(0)" }
    ]
  },
  {
    name: "Eva Hudson",
    role: "Creative Designer",
    image: "https://cdn.tailgrids.com/1.0/assets/images/team/image-07/image-03.png",
    color: "bg-secondary",
    svg: (
      <svg width="45" height="53" viewBox="0 0 45 53" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M2.54166 3.1009C3.39795 3.1009 4.09211 2.40674 4.09211 1.55045C4.09211 0.69416 3.39795 0 2.54166 0C1.68537 0 0.991211 0.69416 0.991211 1.55045C0.991211 2.40674 1.68537 3.1009 2.54166 3.1009Z" fill="#3056D3"/>
        {/* ...más círculos... */}
      </svg>
    ),
    socials: [
      { icon: "facebook", href: "javascript:void(0)" },
      { icon: "twitter", href: "javascript:void(0)" },
      { icon: "instagram", href: "javascript:void(0)" }
    ]
  },
  {
    name: "Jackie Sanders",
    role: "SEO Expert",
    image: "https://cdn.tailgrids.com/1.0/assets/images/team/image-07/image-04.png",
    color: "bg-secondary",
    svg: (
      <svg width="45" height="53" viewBox="0 0 45 53" fill="none">
        <path fillRule="evenodd" clipRule="evenodd" d="M2.54166 3.1009C3.39795 3.1009 4.09211 2.40674 4.09211 1.55045C4.09211 0.69416 3.39795 0 2.54166 0C1.68537 0 0.991211 0.69416 0.991211 1.55045C0.991211 2.40674 1.68537 3.1009 2.54166 3.1009Z" fill="#3056D3"/>
        {/* ...más círculos... */}
      </svg>
    ),
    socials: [
      { icon: "facebook", href: "javascript:void(0)" },
      { icon: "twitter", href: "javascript:void(0)" },
      { icon: "instagram", href: "javascript:void(0)" }
    ]
  }
];

const socialIcons: Record<SocialType, React.ReactNode> = {
  facebook: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M13.3315 7.25625H11.7565H11.194V6.69375V4.95V4.3875H11.7565H12.9377C13.2471 4.3875 13.5002 4.1625 13.5002 3.825V0.84375C13.5002 0.534375 13.2752 0.28125 12.9377 0.28125H10.8846C8.66272 0.28125 7.11584 1.85625 7.11584 4.19062V6.6375V7.2H6.55334H4.64084C4.24709 7.2 3.88147 7.50937 3.88147 7.95937V9.98438C3.88147 10.3781 4.19084 10.7438 4.64084 10.7438H6.49709H7.05959V11.3063V16.9594C7.05959 17.3531 7.36897 17.7188 7.81897 17.7188H10.4627C10.6315 17.7188 10.7721 17.6344 10.8846 17.5219C10.9971 17.4094 11.0815 17.2125 11.0815 17.0437V11.3344V10.7719H11.6721H12.9377C13.3033 10.7719 13.5846 10.5469 13.6408 10.2094V10.1813V10.1531L14.0346 8.2125C14.0627 8.01562 14.0346 7.79063 13.8658 7.56562C13.8096 7.425 13.5565 7.28437 13.3315 7.25625Z" />
    </svg>
  ),
  twitter: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M16.4647 4.83752C16.565 4.72065 16.4343 4.56793 16.2859 4.62263C15.9549 4.74474 15.6523 4.82528 15.2049 4.875C15.7552 4.56855 16.0112 4.13054 16.2194 3.59407C16.2696 3.46467 16.1182 3.34725 15.9877 3.40907C15.458 3.66023 14.8864 3.84658 14.2854 3.95668C13.6913 3.3679 12.8445 3 11.9077 3C10.1089 3 8.65027 4.35658 8.65027 6.02938C8.65027 6.26686 8.67937 6.49818 8.73427 6.71966C6.14854 6.59919 3.84286 5.49307 2.24098 3.79696C2.13119 3.68071 1.93197 3.69614 1.86361 3.83792C1.68124 4.21619 1.57957 4.63582 1.57957 5.07762C1.57957 6.12843 2.15446 7.05557 3.02837 7.59885C2.63653 7.58707 2.2618 7.51073 1.91647 7.38116C1.74834 7.31808 1.5556 7.42893 1.57819 7.59847C1.75162 8.9004 2.80568 9.97447 4.16624 10.2283C3.89302 10.2978 3.60524 10.3347 3.30754 10.3347C3.23536 10.3347 3.16381 10.3324 3.0929 10.3281C2.91247 10.3169 2.76583 10.4783 2.84319 10.6328C3.35357 11.6514 4.45563 12.3625 5.73809 12.3847C4.62337 13.1974 3.21889 13.6816 1.69269 13.6816C1.50451 13.6816 1.42378 13.9235 1.59073 14.0056C2.88015 14.6394 4.34854 15 5.90878 15C11.9005 15 15.1765 10.384 15.1765 6.38067C15.1765 6.24963 15.1732 6.11858 15.1672 5.98877C15.6535 5.66205 16.0907 5.27354 16.4647 4.83752Z" />
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M9.02429 11.8066C10.5742 11.8066 11.8307 10.5501 11.8307 9.00018C11.8307 7.45022 10.5742 6.19373 9.02429 6.19373C7.47433 6.19373 6.21783 7.45022 6.21783 9.00018C6.21783 10.5501 7.47433 11.8066 9.02429 11.8066Z" />
      <path d="M12.0726 1.5H5.92742C3.48387 1.5 1.5 3.48387 1.5 5.92742V12.0242C1.5 14.5161 3.48387 16.5 5.92742 16.5H12.0242C14.5161 16.5 16.5 14.5161 16.5 12.0726V5.92742C16.5 3.48387 14.5161 1.5 12.0726 1.5ZM9.02419 12.6774C6.96774 12.6774 5.34677 11.0081 5.34677 9C5.34677 6.99194 6.99194 5.32258 9.02419 5.32258C11.0323 5.32258 12.6774 6.99194 12.6774 9C12.6774 11.0081 11.0565 12.6774 9.02419 12.6774ZM14.1048 5.66129C13.8629 5.92742 13.5 6.07258 13.0887 6.07258C12.7258 6.07258 12.3629 5.92742 12.0726 5.66129C11.8065 5.39516 11.6613 5.05645 11.6613 4.64516C11.6613 4.23387 11.8065 3.91935 12.0726 3.62903C12.3387 3.33871 12.6774 3.19355 13.0887 3.19355C13.4516 3.19355 13.8387 3.33871 14.1048 3.60484C14.3468 3.91935 14.5161 4.28226 14.5161 4.66935C14.4919 5.05645 14.3468 5.39516 14.1048 5.66129Z" />
      <path d="M13.1135 4.06433C12.799 4.06433 12.5329 4.33046 12.5329 4.64498C12.5329 4.95949 12.799 5.22562 13.1135 5.22562C13.428 5.22562 13.6942 4.95949 13.6942 4.64498C13.6942 4.33046 13.4522 4.06433 13.1135 4.06433Z" />
    </svg>
  )
};

const TeamSection: React.FC = () => (
  <section id="team" className="overflow-hidden bg-gray-1 pb-12 pt-20 dark:bg-dark-2 lg:pb-[90px] lg:pt-[120px]">
    <div className="container mx-auto">
      <div className="-mx-4 flex flex-wrap">
        <div className="w-full px-4">
          <motion.div
            className="mx-auto mb-[60px] max-w-[485px] text-center"
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            <span className="mb-2 block text-lg font-semibold text-primary">
              Our Team Members
            </span>
            <h2 className="mb-3 text-3xl font-bold leading-[1.2] text-dark dark:text-white sm:text-4xl md:text-[40px]">
              Our Creative Team
            </h2>
            <p className="text-base text-body-color dark:text-dark-6">
              There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.
            </p>
          </motion.div>
        </div>
      </div>
      <div className="-mx-4 flex flex-wrap justify-center">
        {team.map((member, idx) => (
          <div key={member.name} className="w-full px-4 sm:w-1/2 lg:w-1/4 xl:w-1/4">
            <motion.div
              className="group mb-8 rounded-xl bg-white px-5 pb-10 pt-12 shadow-testimonial dark:bg-dark dark:shadow-none"
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.15 + idx * 0.05}
            >
              <div className="relative z-10 mx-auto mb-5 h-[120px] w-[120px]">
                <img
                  src={member.image}
                  alt="team image"
                  className="h-[120px] w-[120px] rounded-full"
                />
                <span className={`absolute bottom-0 left-0 -z-10 h-10 w-10 rounded-full ${member.color} opacity-0 transition-all group-hover:opacity-100`}></span>
                <span className="absolute right-0 top-0 -z-10 opacity-0 transition-all group-hover:opacity-100">
                  {member.svg}
                </span>
              </div>
              <div className="text-center">
                <h4 className="mb-1 text-lg font-semibold text-dark dark:text-white">
                  {member.name}
                </h4>
                <p className="mb-5 text-sm text-body-color dark:text-dark-6">
                  {member.role}
                </p>
                <div className="flex items-center justify-center gap-5">
                  {member.socials.map((social) => (
                    <a
                      key={social.icon}
                      href={social.href}
                      className="text-dark-6 hover:text-primary"
                    >
                      {socialIcons[social.icon]}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;