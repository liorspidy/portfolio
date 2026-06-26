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
            I’m a{" "}
            <span className={classes.highlight}>full-stack developer</span>
            &nbsp;with a strong{" "}
            <span className={classes.highlight}>frontend focus</span> and a
            B.Sc. in Computer Science from HIT Holon. I enjoy building products
            where technology, design, and{" "}
            <span className={classes.highlight}>user experience</span> come
            together.{" "}
            <span className={classes.highlight}>Performance</span> and attention
            to detail motivate me most — I care deeply about the small things
            that shape how software feels to use. Working across the stack gives
            me the freedom to understand, build, and improve an entire product
            rather than just a single layer.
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
            I’ve been expanding into&nbsp;
            <span className={classes.highlight}>AWS</span> and&nbsp;
            <span className={classes.highlight}>cloud architecture</span>,
            learning how systems are designed, deployed, and operated at scale.
            I’m drawn to the&nbsp;
            <span className={classes.highlight}>architectural and product thinking</span>,
            not just the implementation, and I do my best work in teams that&nbsp;
            <span className={classes.highlight}>take ownership seriously</span>
            &nbsp;and value engineers who think beyond their immediate task.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.4,
            }}
            className={classes.text}
          >
            Outside of work, you’ll usually find me playing piano, watching
            Marvel movies and series, or diving into a new game — the hobbies
            that help me recharge and come back with fresh energy.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default About;
