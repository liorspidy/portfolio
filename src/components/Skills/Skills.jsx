import { useState } from "react";
import { motion } from "framer-motion";
import classes from "./Skills.module.scss";
import {logosData} from "../../logos";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

const Skills = () => {
  const { isVisible, elementRef } = useIntersectionObserver(0.3);
  const [hoveredId, setHoveredId] = useState(null);

  const logos = logosData.slice(0, 13);

  const logosList = logos.map((logo) => (
    <motion.li
      initial={{ y: 50, opacity: 0 }}
      whileHover={{ scale: 1.1 }}
      animate={
        isVisible
          ? {
              y: 0,
              opacity: 1,
              scale: hoveredId && hoveredId !== logo.id ? 0.9 : 1,
            }
          : {}
      }
      transition={{
        y: {
          type: "spring",
          stiffness: 100,
          damping: 7,
          duration: 0.5,
          delay: logo.id * 0.1,
        },
        opacity: { duration: 0.5, delay: logo.id * 0.1 },
      }}
      className={classes.listItem}
      key={logo.id}
      onMouseEnter={() => setHoveredId(logo.id)}
      onMouseLeave={() => setHoveredId(null)}
    >
      <img
        title={logo.name}
        className={classes.img}
        src={logo.link}
        alt={logo.name}
        loading="lazy"
      />
    </motion.li>
  ));

  return (
    <section className={classes.skills} ref={elementRef} id="skills">
      <h2 className={classes.title}>Skills & Technologies</h2>
      <div className={classes.main}>
        <ul className={classes.list}>{logosList}</ul>

        <div className={classes.content}>
          <p className={classes.text}>
            When it comes to&nbsp;<span className={classes.highlight}>front-end,</span> I bring
            projects to life with mostly React and Angular creating fast,
            engaging, and responsive interfaces that keep users coming back. I
            dive into the details, whether it’s adding smooth animations with
            Framer Motion or designing layouts that adapt seamlessly across
            devices.
          </p>
          <p className={classes.text}>
            On the <span className={classes.highlight}>back end,</span> I’m all
            about building strong foundations. I work with Node.js, MongoDB, and
            Postgres or MySQL to design APIs that are scalable and efficient.
            Security, speed, and stability are at the core of my approach. The
            tools right here are what make my back-end work - eneabling data to
            flow smoothly, securely, and in sync with front-end performance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
