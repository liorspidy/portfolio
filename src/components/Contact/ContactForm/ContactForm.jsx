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
      {!isSending && (isSent || hasError) && (
        <p className={`${classes.status} ${hasError ? classes.statusError : classes.statusSuccess}`}>
          {status}
        </p>
      )}
      {isSending && !isSent && (
        <p className={`${classes.status} ${classes.statusSending}`}>
          <span className={classes.spinner} aria-hidden="true" />
          Sending your message…
        </p>
      )}
      {!isSending && !isSent && (
        <form className={classes.form} onSubmit={handleSubmit}>
          <div className={classes.inputs}>
            <div className={classes.inputWrapper}>
              <label className={classes.label} htmlFor="contact-subject">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                className={classes.input}
                type="text"
                placeholder="What's this about?"
                required
                onInput={(e) => setSubject(e.target.value)}
              />
            </div>
            <div className={classes.inputWrapper}>
              <label className={classes.label} htmlFor="contact-email">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                className={classes.input}
                type="email"
                placeholder="you@example.com"
                required
                onInput={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className={classes.inputWrapper}>
              <label className={classes.label} htmlFor="contact-message">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className={classes.textarea}
                placeholder="Tell me a little about your project…"
                required
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </div>
          <button className={classes.button} type="submit">
            Send message
            <span className={classes.arrow} aria-hidden="true">→</span>
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
