import classes from "./Contact.module.scss";
import ContactForm from "./ContactForm/ContactForm";

const Contact = () => {
  return (
    <section className={classes.contact} id="contact">
      <h2 className={classes.title}>Contact Me</h2>
      <div className={classes.main}>
        <div className={classes.content}>
          <p className={classes.text}>
            Lets keep in touch! <br />
            If you have any questions or want to work together, feel free to
            contact me.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
};

export default Contact;
