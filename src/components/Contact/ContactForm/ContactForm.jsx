import classes from "./ContactForm.module.scss";

const ContactForm = () => {
  const submitHandler = (e) => {
    e.preventDefault();
  };

  return (
    <form className={classes.contactForm} onSubmit={submitHandler}>
      <div className={classes.inputs}>
        <div className={classes.inputWrapper}>
          <label className={classes.label} htmlFor="name">
            Name
          </label>
          <input className={classes.input} type="text" />
        </div>
        <div className={classes.inputWrapper}>
          <label className={classes.label} htmlFor="email">
            Email
          </label>
          <input className={classes.input} type="email" />
        </div>
        <div className={classes.inputWrapper}>
          <label className={classes.label} htmlFor="message">
            Message
          </label>
          <textarea className={classes.textarea} />
        </div>
      </div>
      <div className={classes.imageWrapper}></div>
      <button className={classes.button} type="submit">
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
