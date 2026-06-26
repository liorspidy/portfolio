import { motion } from "framer-motion";
import classes from "./Skills.module.scss";
import {logosData} from "../../logos";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

const Skills = () => {
  const { isVisible, elementRef } = useIntersectionObserver(0.3);

  const logos = logosData;

  const logosList = logos.map((logo) => (
    <motion.li
      initial={{ y: 50, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : {}}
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
    >
      <a
        className={classes.ball}
        href={logo.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Visit ${logo.label}`}
        aria-label={`Visit the official ${logo.label} website`}
      >
        <img
          title={logo.label}
          className={classes.img}
          src={logo.link}
          alt={logo.label}
          loading="lazy"
        />
      </a>
      <span className={classes.label}>{logo.label}</span>
    </motion.li>
  ));

  return (
    <section className={classes.skills} ref={elementRef} id="skills">
      <h2 className={classes.title}>Awesome Skills</h2>
      <div className={classes.main}>
        <ul className={classes.list}>{logosList}</ul>

        <div className={classes.content}>
          <p className={classes.text}>
            <span className={classes.highlight}>Front-end</span> is where I
            spend most of my time, working primarily with&nbsp;
            <span className={classes.highlight}>React</span>, TypeScript,
            JavaScript, and modern CSS/SCSS to build interfaces that are fast
            and maintainable. I enjoy translating ideas from&nbsp;
            <span className={classes.highlight}>Figma</span> into
            production-ready applications, with attention to the details that
            shape the user experience — from responsive layouts to interactions
            and performance. Whether it’s a modern React app or legacy jQuery
            code, my focus is always on software that feels polished and
            reliable.
          </p>
          <p className={classes.text}>
            On the <span className={classes.highlight}>back end</span>, I work
            with <span className={classes.highlight}>Node.js</span> and both
            relational and document databases like PostgreSQL, MySQL, and
            MongoDB. My goal isn’t just to expose endpoints, but to design
            systems that are easy to maintain, integrate, and evolve as products
            grow. <span className={classes.highlight}>GitHub</span>,&nbsp;
            <span className={classes.highlight}>AWS</span>, and Docker let me
            work beyond application code and understand how software is deployed
            and operated in production. I enjoy owning the full lifecycle — from
            the first UI component to the infrastructure behind it — and I’m
            drawn to the&nbsp;
            <span className={classes.highlight}>architectural and design thinking</span>
            &nbsp;that shapes how systems are structured and how products evolve.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
