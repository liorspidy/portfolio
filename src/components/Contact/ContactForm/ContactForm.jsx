import { useState } from "react";
import classes from "./ContactForm.module.scss";
import axios from "axios";

const ContactForm = () => {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [hasError, setHasError] = useState(false);

  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const endpoint = "https://formspree.io/f/xldenyez";

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      email,
      subject,
      message,
    };

    try {
      setIsSending(true);
      const response = await axios.post(endpoint, formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status === 200) {
        setStatus("Email sent successfully! will be in touch soon.");
        setIsSent(true);
      }
    } catch (error) {
      setStatus("Failed to send email.");
      setHasError(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className={classes.contactForm}>
      {!isSending && (isSent || hasError) && <p className={classes.text}>{status}</p>}
      {isSending && !isSent && <p className={classes.text}>Sending...</p>}
      {!isSending && !isSent && (
        <form className={classes.form} onSubmit={handleSubmit}>
          <div className={classes.inputs}>
            <div className={classes.inputWrapper}>
              <label className={classes.label}>Subject</label>
              <input
                className={classes.input}
                type="text"
                onInput={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className={classes.inputWrapper}>
              <label className={classes.label}>Email</label>
              <input
                className={classes.input}
                type="email"
                onInput={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className={classes.inputWrapper}>
              <label className={classes.label}>Message</label>
              <textarea
                className={classes.textarea}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>
          <div className={classes.imageWrapper}></div>
          <button className={classes.button} type="submit">
            Submit
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
