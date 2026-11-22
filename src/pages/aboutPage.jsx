import React from "react";
import { motion } from "framer-motion";
import { useDarkMode } from "../components/DarkModeContext";
import gradient from "../assets/gradient2.webp";
import metal from "../assets/metal.webp";
import phone from "../assets/phone.webp";
import cube from "../assets/cubes.webp";
import hc from "../assets/hc.webp";
import cg from "../assets/cg.webp";
import gradient4 from "../assets/gradient4.webp";
import cs from "../assets/cs.webp";
import DarkModeToggle from '../components/DarkModeToggle';

const AboutPage = () => {
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardVariants = {
    offscreen: {
      y: 100,
      opacity: 0,
    },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.4,
        duration: 0.8,
      },
    },
  };

  const headingGradientStyle = {
    backgroundImage: isDarkMode
      ? "linear-gradient(174.32deg, #FFFFFF -42.01%, #9C65D4 120.23%, #6E1CBF 178.24%, #470974 179.09%)"
      : "linear-gradient(177.11deg, #A62AD2 2.4%, #6E1CBF 30.78%, #470974 97.6%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    color: "transparent",
  };

  const glassCardStyle = {
    background: isDarkMode
      ? "radial-gradient(100% 359.18% at 243.73% -206.45%, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.2) 100%)"
      : "#FFFFFF",
    boxShadow: isDarkMode
      ? "0 20px 40px rgba(0, 0, 0, 0.4)"
      : "0 20px 30px rgba(0,0,0,0.3)",
    backdropFilter: isDarkMode ? "blur(20px)" : "none",
    border: isDarkMode
      ? "1px solid rgba(255, 255, 255, 0.1)"
      : "1px solid transparent",
  };

  const values = [
    {
      title: "Authenticity",
      description:
        "We believe people should be able to show up as themselves. We encourage genuine interactions based on real interests, shared moments, and honest representation.",
      icon: (
        <svg
          className="w-full h-full object-contain"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
          />
        </svg>
      ),
    },
    {
      title: "Complementary Teamwork",
      description:
        "We believe that no one needs to know everything. We value a diverse team where different skills, perspectives, and strengths complement one another. Every person, no matter their role, significantly contributes to our progress.",
      icon: (
        <svg
          className="w-full h-full object-contain"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
    },
    {
      title: "Cultural Openness",
      description:
        "We value a cosmopolitan mindset that welcomes different cultures, backgrounds, life experiences, personalities, and ways of thinking. These differences help us better understand people and build a platform that reflects the real world around us.",
      img: cg,
    },
    {
      title: "Community Impact",
      description:
        "We were designed to strengthen real-world communities. We want to help people connect with those around them, support local businesses, discover local places and events, and contribute positively to their surroundings.",
      img: hc,
    },
    {
      title: "Respect and Understanding",
      description:
        "We believe meaningful connection starts with kindness, patience, and mutual respect. We are rooted in the idea that people should support one another, seek to understand different perspectives, and help create a less divided and more connected world.",
      img: cs,
    },
  ];

  const renderWhoAreWeContent = () => (
    <div
      className="text-[14px] sm:text-[15px] lg:text-[17px] font-medium leading-[145%] tracking-[0px] text-center space-y-3.5"
      style={{
        color: isDarkMode ? "#E2E8F0" : "#111827",
        fontWeight: isDarkMode ? "400" : "500",
      }}
    >
      <p>
        At PeakTew, we are a diverse, international group of 30 passionate
        members from 24 nationalities located across 11 time zones. Our team
        comes from different countries, cultures, educational backgrounds, and
        life experiences, with ages ranging from 18 to 30.
      </p>
      <p>
        What makes us unique is our global and collective nature. The project
        has been built across the world, from busy cities to remote mountains,
        by way of iconic coastlines to vast deserts, through the contributions
        of people with different perspectives and skills. What started as Lucas’
        idea (our founder) has evolved into a highly skilled team united by a
        shared vision.
      </p>
      <p>
        As we continue to grow and become a more structured organization, we
        are preparing for the next stages of development, expansion, and
        long-term growth. Along the way, we have strengthened our work by
        speaking directly with potential users, learning from their experiences,
        and receiving support from prestigious advisors and partners who believe
        in the impact we can have.
      </p>
      <p>
        We are united by the belief that PeakTew can become more than an app. It
        can become a helpful tool in everyday life, guiding people as they
        experience their surroundings, support one another, and rediscover the
        value of real-world connection.
      </p>
    </div>
  );

  const renderStoryContent = () => (
    <div
      className="text-[14px] sm:text-[15px] lg:text-[17px] font-medium leading-[145%] tracking-[0px] text-center space-y-3.5"
      style={{
        color: isDarkMode ? "#E2E8F0" : "#111827",
        fontWeight: isDarkMode ? "400" : "500",
      }}
    >
      <p>
        The idea for PeakTew first emerged in December 2022, when Lucas was
        studying in Singapore and wanted to feel more aware of what surrounded
        him in the city.
      </p>
      <p>
        After visiting the main must-see places, he realized he had only
        experienced a small part of what Singapore truly had to offer. He
        decided to explore different neighborhoods, observing everyday places,
        local businesses, streets, and hidden spots that reflected real life
        beyond the tourist experience.
      </p>
      <p>
        During one of these walks, he wondered whether his phone could help him
        notice meaningful opportunities nearby, not by keeping him focused on a
        screen, but by gently notifying him when something worth discovering was
        close. A later conversation with a friend helped shape the idea further,
        expanding it into a concept built around people, places, and events.
      </p>
      <p>
        PeakTew was born from the belief that meaningful opportunities are often
        already around us. Sometimes, we simply need the right tool to notice
        them.
      </p>
    </div>
  );

  return (
    <>
      {/* Dark Mode Toggle */}
      <DarkModeToggle />

      {/* Section 1 */}
      <motion.section
        className="w-full flex flex-col gap-10 md:gap-12 px-6 sm:px-10 md:px-14 lg:px-[100px] xl:px-[130px] py-16 md:py-20 z-10 transition-colors duration-500 relative"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Desktop Gradient 2*/}
        <motion.img
          src={gradient}
          alt=""
          className="hidden md:block absolute -top-[5%] right-0 z-0 w-[800px] pointer-events-none"
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 0.7 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {/* Title */}
        <motion.div className="w-full max-w-6xl relative z-10" variants={itemVariants}>
          <motion.h1
            className="text-[40px] md:text-[clamp(48px,8vw,128px)] font-extrabold leading-[48px] md:leading-[165px] tracking-[0px] md:tracking-[-0.4px]"
            style={headingGradientStyle}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Meet PeakTew
          </motion.h1>
        </motion.div>

        {/* Paragraphs */}
        <motion.div
          className="w-full flex flex-col gap-6 relative z-10"
          style={{ fontWeight: isDarkMode ? "400" : "500" }}
          variants={containerVariants}
        >
          <motion.div
            className="text-[15px] sm:text-[18px] md:text-[21px] lg:text-[23px] leading-[145%] space-y-6 transition-colors duration-300"
            style={{ color: isDarkMode ? "#E2E8F0" : "#220239" }}
            variants={itemVariants}
          >
            <p>
              In a world where many opportunities pass by unnoticed, we created
              PeakTew with the purpose of helping others discover meaningful
              people, places, and events around them in real time.
            </p>
            <p>
              Unlike traditional social platforms that keep our generation
              scrolling, we decided to take action and give us the possibility
              to reconnect with the real world around us. As Gen Z ourselves, we
              know the feeling of wanting to connect more naturally while
              spending less time stuck on our phones. Since excessive screen time
              can contribute to mental health challenges, our mission is to
              reduce endless content consumption by encouraging real-life
              experiences. We believe technology should be useful, simple, and
              subtle, helping users spend less time online and more time living
              in the moment.
            </p>
            <p>
              Since our creation in January 2023, we have gained recognition for
              our innovative approach to social networking. In 2024, we received
              the International Business Award at the Proving Ground Contest and
              were nominated to represent South Carolina at the Southeastern
              Conference (SEC) Competition. Social responsibility is deeply
              rooted in our mission, which was built around the UN Sustainable
              Development Goals (SDGs), including N°3-Good Health and
              Well-being, N°8-Decent Work and Economic Growth, N°11-Sustainable
              Cities and Communities, and N°12-Responsible Consumption and
              Production.
            </p>

            {/* Core Purpose Callout */}
            <motion.div
              className="mt-12 pl-6 sm:pl-8 border-l-2 transition-colors duration-300"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              style={{
                borderColor: isDarkMode ? "#C084FC" : "#7E22CE",
              }}
            >
              <div className="flex items-center gap-2.5 mb-2.5">
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: isDarkMode ? "#d6a9f5" : "#7636a4" }}
                />
                <span
                  className="text-xs sm:text-sm font-bold tracking-widest uppercase"
                  style={{ color: isDarkMode ? "#d6a9f5" : "#7636a4" }}
                >
                  Our Core Purpose
                </span>
              </div>
              <p
                className="text-[17px] sm:text-[20px] md:text-[23px] leading-[150%]"
                style={{
                  color: isDarkMode ? "#FFFFFF" : "#1F102F",
                  fontWeight: isDarkMode ? "400" : "500"
                }}
              >
                Our goal is simple: to help people discover exciting opportunities
                they might otherwise miss. What if the next opportunity could lead
                to a meaningful conversation, a new friendship, a favorite place,
                a memorable event, or simply a better connection with the world
                around you?
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Section 2 */}
      <motion.section
        className="w-full relative px-6 sm:px-10 md:px-14 lg:px-[100px] xl:px-[130px] py-12 md:py-24 overflow-hidden z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        {/* Mobile Gradient 2*/}
        <motion.img
          src={gradient}
          alt=""
          className="block md:hidden absolute top-3/5 -translate-y-1/2 right-0 z-0 w-[500px] pointer-events-none opacity-70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {/* Metal star icon */}
        <motion.img
          src={metal}
          alt=""
          className="absolute top-0 right-0 sm:top-0 sm:right-12 lg:-top-10 md:right-10 xl:right-60 z-0 w-[120px] sm:w-[130px] md:w-[150px] lg:w-[200px] object-contain pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <motion.div
          className="w-full max-w-6xl mb-10 md:mb-16 pt-6 sm:pt-4 md:pt-0 relative z-10"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2
            className="text-[36px] sm:text-[48px] md:text-[58px] lg:text-[80px] xl:text-[92px] font-extrabold pr-20 leading-[42px] sm:leading-[56px] md:leading-[70px] lg:leading-[95px]"
            style={headingGradientStyle}
          >
            From a Walk in Singapore to a Global Mission
          </h2>
        </motion.div>

        {/* MOBILE LAYOUT */}
        <motion.div
          className="flex flex-col gap-6 md:hidden relative z-10"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
        >
          <motion.div className="flex items-center justify-center py-2" variants={cardVariants}>
            <img src={phone} alt="" className="w-44 h-44 sm:w-56 sm:h-56 object-contain" />
          </motion.div>

          <motion.div
            className="p-6 sm:p-8 rounded-3xl flex flex-col justify-center items-center text-center transition-colors duration-300 relative z-10"
            style={glassCardStyle}
            variants={cardVariants}
          >
            <h2
              className="text-[32px] sm:text-[40px] font-extrabold leading-[38px] sm:leading-[48px] tracking-[-0.4px] text-center mb-4"
              style={{ color: isDarkMode ? "#FFFFFF" : "#8140C3" }}
            >
              Who We Are
            </h2>
            {renderWhoAreWeContent()}
          </motion.div>

          <motion.div
            className="p-6 sm:p-8 rounded-3xl flex flex-col justify-center items-center text-center transition-colors duration-300 relative z-10"
            style={glassCardStyle}
            variants={cardVariants}
          >
            <h2
              className="text-[32px] sm:text-[40px] font-extrabold leading-[38px] sm:leading-[48px] tracking-[-0.4px] text-center mb-4"
              style={{ color: isDarkMode ? "#FFFFFF" : "#8140C3" }}
            >
              Our Story
            </h2>
            {renderStoryContent()}
          </motion.div>

          <motion.div className="flex items-center justify-center py-2" variants={cardVariants}>
            <img src={cube} alt="" className="w-44 h-44 sm:w-56 sm:h-56 object-contain" />
          </motion.div>
        </motion.div>

        {/* DESKTOP/TABLET LAYOUT */}
        <motion.div
          className="hidden md:grid grid-cols-2 grid-rows-[auto_1fr_auto] gap-x-8 lg:gap-x-14 gap-y-8 items-stretch relative z-10"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
        >
          {/* First Card */}
          <motion.div
            className="col-start-1 row-start-1 row-span-2 p-6 lg:p-8 xl:p-10 rounded-3xl h-full flex flex-col justify-center items-center text-center transition-colors duration-300 relative z-10"
            style={glassCardStyle}
            variants={cardVariants}
          >
            <h2
              className="text-[32px] lg:text-[42px] font-extrabold leading-[40px] lg:leading-[54px] tracking-[-0.4px] text-center mb-4"
              style={{ color: isDarkMode ? "#FFFFFF" : "#8140C3" }}
            >
              Who We Are
            </h2>
            {renderWhoAreWeContent()}
          </motion.div>

          {/* Cube Icon */}
          <motion.div
            className="col-start-2 row-start-1 flex items-center justify-center py-6"
            variants={cardVariants}
          >
            <img src={cube} alt="" className="w-56 h-56 lg:w-68 lg:h-68 object-contain" />
          </motion.div>

          {/* Second Card */}
          <motion.div
            className="col-start-2 row-start-2 row-span-2 p-6 lg:p-8 xl:p-10 rounded-3xl h-full flex flex-col justify-center items-center text-center transition-colors duration-300 relative z-20"
            style={glassCardStyle}
            variants={cardVariants}
          >
            <h2
              className="text-[32px] lg:text-[42px] font-extrabold leading-[40px] lg:leading-[54px] tracking-[-0.4px] text-center mb-4"
              style={{ color: isDarkMode ? "#FFFFFF" : "#8140C3" }}
            >
              Our Story
            </h2>
            {renderStoryContent()}
          </motion.div>

          {/* Phone Icon */}
          <motion.div
            className="col-start-1 row-start-3 flex items-center justify-center py-6"
            variants={cardVariants}
          >
            <img src={phone} alt="" className="w-56 h-56 lg:w-68 lg:h-68 object-contain" />
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Section 3 */}
      <motion.section
        className="w-full relative px-6 sm:px-10 md:px-14 lg:px-[100px] xl:px-[130px] overflow-hidden z-10 pt-20 pb-20 md:pb-70"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Gradient 4 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-3/5 -translate-y-1/3 w-[600px] sm:w-[800px] md:w-[900px] z-0 pointer-events-none">
          <motion.img
            src={gradient4}
            alt=""
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
        </div>

        <div className="w-full relative z-10">
          <motion.h2
            className="text-[38px] sm:text-[46px] md:text-[58px] lg:text-[80px] font-extrabold leading-[42px] sm:leading-[54px] md:leading-[70px] lg:leading-[95px] tracking-[0%] mb-6 md:mb-8"
            style={headingGradientStyle}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            We're Here for the <br className="hidden xl:block" /> Right Reasons
          </motion.h2>

          <motion.p
            className="text-[15px] sm:text-[17px] md:text-[20px] lg:text-[21px] leading-[145%] mb-12 md:mb-16 max-w-5xl transition-colors duration-300"
            style={{
              color: isDarkMode ? "#E2E8F0" : "#220239",
              fontWeight: isDarkMode ? "400" : "500",
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Our values guide not only how we work as a team, but also the kind
            of community we want to help create. They shape how we develop
            PeakTew, how we support our users, and how we hope people interact
            with one another through the platform. As PeakTew grows, we want
            everyone involved, including local businesses, NGOs, event hosts,
            community groups, and future partners, to follow these values and
            help build a positive, safe, and welcoming community.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-6 lg:gap-8 z-10 w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            {values.map((val) => (
              <motion.div
                key={val.title}
                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-22px)] py-8 px-5 lg:py-10 lg:px-6 rounded-3xl flex flex-col justify-start items-center text-center transition-colors duration-300 relative z-10"
                style={glassCardStyle}
                variants={cardVariants}
                whileHover={{ scale: 1.03 }}
              >
                {val.img ? (
                  <motion.img
                    src={val.img}
                    alt={val.title}
                    className={`mx-auto w-14 lg:w-18 h-12 lg:h-16 mb-4 lg:mb-5 object-contain transition-all duration-300 ${isDarkMode ? "brightness-0 invert" : ""
                      }`}
                    whileHover={{ rotate: 5 }}
                  />
                ) : (
                  <motion.div
                    className="mx-auto w-16 lg:w-20 h-14 lg:h-18 mb-2 lg:mb-3 flex items-center justify-center"
                    style={{ color: isDarkMode ? "#FFFFFF" : "#8140C3" }}
                    whileHover={{ rotate: 5 }}
                  >
                    {val.icon}
                  </motion.div>
                )}

                <h3
                  className="text-[20px] lg:text-[25px] font-semibold tracking-[-0.4px] text-center mb-2.5 lg:mb-3.5 leading-tight"
                  style={{ color: isDarkMode ? "#FFFFFF" : "#8140C3" }}
                >
                  {val.title}
                </h3>
                <p
                  className="text-[14px] lg:text-[15px] font-light leading-[145%] tracking-[0%] text-center"
                  style={{ color: isDarkMode ? "#E2E8F0" : "#111827" }}
                >
                  {val.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default AboutPage;
