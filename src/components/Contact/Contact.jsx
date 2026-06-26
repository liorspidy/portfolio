import classes from "./Contact.module.scss";
import ContactForm from "./ContactForm/ContactForm";
import letsMeetImage from "../../assets/images/lets-meet.png";
import useIntersectionObserver from "../../hooks/useIntersectionObserver";
import { motion } from "framer-motion";

const Contact = () => {
  const { isVisible, elementRef } = useIntersectionObserver(0.3);

  return (
    <section className={classes.contact} id="contact" ref={elementRef}>
      <h2 className={classes.title}>Contact Me</h2>
      <div className={classes.main}>
        <div className={classes.content}>
          <p className={classes.text}>
            Got a project in mind? Let's talk. <br />
            Whether it's a quick question or a full collaboration, I'm always
            open to connect.
          </p>
        </div>
        <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : {}}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 7,
          duration: 0.5,
        }}
        className={classes.formSection}>
          <ContactForm />
          <div className={classes.letsMeetImageWrapper}>
            <img src={letsMeetImage} alt="Lets meet" loading="lazy"/>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
