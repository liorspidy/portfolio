import classes from "./About.module.scss";
import image1 from "../../assets/images/meAI.jpeg";
import { motion } from "framer-motion";
import spiderman from "../../assets/images/spiderman.jpg";
import controller from "../../assets/images/controller.webp";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

const About = () => {
  const { isVisible, elementRef } = useIntersectionObserver(0.3);

  return (
    <section className={classes.about} id="about" ref={elementRef}>
      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        animate={isVisible ? { opacity: 1, y: 0 } : {}}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 10,
        }}
        className={classes.title}
      >
        WHO AM I?
      </motion.h2>
      <div className={classes.main}>
        <div className={classes.images}>
          {isVisible && (
            <div className={`${classes.imageContainer} ${classes.me}`}>
              <img
                id="me"
                src={image1}
                alt="me"
                className={classes.image}
                loading="lazy"
              />
            </div>
          )}

          {isVisible && (
            <div className={`${classes.imageContainer} ${classes.controller}`}>
              <img
                id="controller"
                src={controller}
                alt="controller"
                className={classes.image}
                loading="lazy"
              />
            </div>
          )}

          {isVisible && (
            <div className={`${classes.imageContainer} ${classes.spiderman}`}>
              <img
                id="spiderman"
                src={spiderman}
                alt="spiderman"
                className={classes.image}
                loading="lazy"
              />
            </div>
          )}
        </div>
        <div className={classes.content}>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
            }}
            className={classes.text}
          >
            With <span className={classes.highlight}>three years</span> in the
            tech world and a&nbsp;
            <span className={classes.highlight}>B.Sc. from HIT Holon</span>, I’m
            a&nbsp;
            <span className={classes.highlight}>Full-Stack Developer</span> with
            a passion for creating responsive, user-friendly web apps. I'm all
            about blending creativity with functionality, whether it’s crafting
            an&nbsp;
            <span className={classes.highlight}>e-commerce platform</span> or
            designing an interactive app in&nbsp;
            <span className={classes.highlight}>React and Angular</span>. I
            believe in building digital experiences that people genuinely enjoy,
            and I’m always refining my skills to stay ahead in the ever-evolving
            tech landscape.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.2,
            }}
            className={classes.text}
          >
            When I'm not coding, you'll probably find me geeking out over Marvel
            movies, jamming on my piano, or leveling up in a new game. Driven by
            curiosity and a love for all things tech,
            <span className={classes.highlight}>
              &nbsp;I'm here to make an impact
            </span>
            &nbsp;and bring a bit of fun to the web. Let’s connect and shape the
            future of the digital world together!
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default About;
