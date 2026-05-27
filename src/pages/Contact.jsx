import { useRef, useState } from "react";
import "./Contact.css";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const [messageSent, setMessageSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_w7ri8k7",
        "template_x7g5pdv",
        form.current,
        {
          publicKey: "-n1x_vvgFu-6NAGE8",
        }
      )
      .then(
        () => {
          // pokaži success poruku
          setMessageSent(true);

          // reset forme
          form.current.reset();

          // makni poruku nakon 3 sekunde
          setTimeout(() => {
            setMessageSent(false);
          }, 3000);
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="contact-page">
      <h1>Contact us</h1>

      <p>Contact us if you are interested or have any questions?</p>
      <p>We look forward to your message</p>

      {messageSent ? (
        <div className="success-message">
          <h2>Message sent!</h2>
          <p>Thank you for contacting us.</p>
        </div>
      ) : (
        <form ref={form} onSubmit={sendEmail}>
          <label>Name</label>
          <input
            type="text"
            name="user_name"
            placeholder="Your name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="user_email"
            placeholder="your@email.com"
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Write your message..."
            required
          />

          <input type="submit" value="Send Message" />
        </form>
      )}
    </div>
  );
}

export default Contact;