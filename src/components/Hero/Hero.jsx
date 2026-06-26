import classes from "./Hero.module.scss";
import me from "../../assets/images/me.jpeg";
import dots1 from "../../assets/images/dots1.svg";
import dots2 from "../../assets/images/dots2.svg";
import coin from "../../assets/images/coin.gif";
import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import resume from "../../assets/resume.pdf";
import Background from "../Background/Background";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";

const Hero = () => {
  const { isVisible, elementRef } = useIntersectionObserver(0.3);
  const titleRef = useRef(null);
  const timeoutRefs = useRef([]);

  const YEARS = new Date().getFullYear() - 2022;

  const showCoin = () => {
    const coinImgElement = document.createElement("img");
    coinImgElement.src = coin;
    coinImgElement.alt = "coin";
    coinImgElement.className = classes.coin;

    coinImgElement.style.left = `${Math.random() * 80}%`;
    titleRef.current.appendChild(coinImgElement);

    const timeoutId = setTimeout(() => {
      titleRef.current.removeChild(coinImgElement);
    }, 800);

    timeoutRefs.current.push(timeoutId);
  };

  // Clear timeouts on unmount
  useEffect(() => {
    return () => {
      timeoutRefs.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  return (
    <section className={classes.hero} id="home" ref={elementRef}>
      <motion.div
        className={classes.content}
        initial={{ y: -50, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : {}}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 7,
          duration: 0.5,
          delay: 0.3,
        }}
      >
        <span className={classes.name}>LIOR FRIDMAN</span>

        <motion.h1
          whileTap={{ scale: 1.05 }}
          onTap={showCoin}
          className={classes.title}
          ref={titleRef}
        >
          Full Stack <br />
          Developer
        </motion.h1>

        <p className={classes.par}>
          <span className={classes.strong}>Frontend-focused</span>, fullstack
          capable — building
          <span className={classes.strong}> polished, performant</span> web apps with
          <span className={`${classes.strong} ${classes.react}`}>
            &nbsp;React
          </span>
        </p>

        <div className={classes.stats}>
          <div className={classes.stat}>
            <div className={classes.squircle}>
              <span className={classes.statNumber}>{YEARS}+</span>
            </div>
            <span className={classes.statLabel}>Years of experience</span>
          </div>

          <div className={classes.stat}>
            <div className={classes.squircle}>
              <span className={`${classes.statNumber} ${classes.infinity}`}>∞</span>
            </div>
            <span className={classes.statLabel}>Passion for Code</span>
          </div>
        </div>

        <div className={classes.resumeWrapper}>
          <a
            role="button"
            href={resume}
            download="Lior Fridman CV.pdf"
            className={classes.resume}
          >
            Download CV
          </a>
        </div>
      </motion.div>

      <motion.div
        className={classes.imgWrapper}
        initial={{ y: 50, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : {}}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 7,
          duration: 0.5,
          delay: 0.3,
        }}
      >
        <img
          className={classes.img}
          src={me}
          alt="an image of me"
          loading="lazy"
        />
        <img
          className={classes.dots1}
          src={dots1}
          alt="dots1"
          loading="lazy"
        />
        <img
          className={classes.dots2}
          src={dots2}
          alt="dots2"
          loading="lazy"
        />
      </motion.div>
      <Background />
    </section>
  );
};

export default Hero;
