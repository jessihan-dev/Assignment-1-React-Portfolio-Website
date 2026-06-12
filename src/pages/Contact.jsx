function Contact() {
  return (
    <div>
        <br></br>
      <h1>Contact Me</h1>
      <div style={styles.contactForm}>
  <form>

    <label>First Name </label>
    <input
      type="text"
      placeholder="Enter your first name"
      style={{ marginRight: "15px" }}
      required
    />
    

    <label>Last Name </label>
    <input
      type="text"
      placeholder="Enter your last name"
      required
    />
<br></br>
    <label>Contact Number </label>
    <input
      type="tel"
      placeholder="Enter your phone number"
    />
<br></br>
    <label>Email Address </label>
    <input
      type="email"
      placeholder="Enter your email address"
      required
    />
<br></br>
<br></br>
    <label>Message </label>
    <textarea
      rows="5"
      placeholder="Enter your message"
      required
    ></textarea>

    <button type="submit">
      Send Message
    </button>

  </form>
</div>
    </div>
  );
}

const styles = {
  contactForm: {
    maxWidth: "600px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
  },
};

export default Contact;