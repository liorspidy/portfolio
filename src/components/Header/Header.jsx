/* eslint-disable react/prop-types */
import classes from "./Header.module.scss";
import logo from "../../assets/images/logo.gif";
import { motion } from "framer-motion";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useEffect, useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Header = ({ mainRef }) => {
  const [scrolled, setScrolled] = useState(false);
  const [showHeader, setShowHeader] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const navMap = [
    { name: "home", link: "#home" },
    { name: "about", link: "#about" },
    { name: "skills", link: "#skills" },
    { name: "projects", link: "#projects" },
    { name: "contact", link: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [mainRef]);

  const linkHandler = (event, link) => {
    event.preventDefault();
    const targetElement = document.querySelector(link);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }

    if(showHeader) {
      setShowHeader(false);
    }
  };

  const stoggleHeaderHandler = () => {
    setShowHeader((prevState) => !prevState);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
      } else {
        setIsMobile(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <motion.header
      className={`${classes.header} ${scrolled ? classes.scrolled : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.5,
      }}
    >
      <button className={classes.mobile} onClick={stoggleHeaderHandler}>
        <MenuIcon
          sx={{
            fontSize: 48,
          }}
        />
      </button>
      <div
        className={`${classes.desktop} ${scrolled ? classes.scrolled : ""} ${
          showHeader ? classes.show : ""
        }`}
      >
        <motion.a
          href="/"
          className={classes.logoWrapper}
          whileHover={{ scale: 1.1 }}
        >
          <img
            className={classes.logoIcon}
            src={logo}
            alt="logo"
            loading="lazy"
          />
        </motion.a>

        <div className={classes.rightSide}>
          <nav className={classes.nav}>
            <ul className={classes.list}>
              {navMap.map((item) => (
                <motion.li key={item.name} className={classes.item}>
                  <a
                    className={classes.link}
                    href={`${item.link}`}
                    onClick={(event) => linkHandler(event, item.link)}
                  >
                    {item.name.toUpperCase()}
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className={classes.social}>
            <motion.a
              className={classes.link}
              href="https://www.linkedin.com/in/lior-fridman-603b22214/"
              target="_blank"
            >
              <LinkedInIcon
                sx={{
                  scale: 1.5,
                  color: "white",
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: scrolled ? "#8489e7" : isMobile ? "#8489e7" : "#000000",
                    transition: "color 0.3s ease",
                  },
                }}
              />
            </motion.a>
            <motion.a
              className={classes.link}
              href="https://github.com/liorspidy?tab=repositories"
              target="_blank"
            >
              <GitHubIcon
                sx={{
                  scale: 1.5,
                  color: "white",
                  transition: "color 0.3s ease",
                  "&:hover": {
                    color: scrolled ? "#8489e7" : isMobile ? "#8489e7" : "#000000",
                    transition: "color 0.3s ease",
                  },
                }}
              />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
