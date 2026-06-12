function About() {
  return (
    <div className="page">
        <br></br>
      <h1>Jessi Hannon</h1>

      <img
        src="/images/profile.jpg"
        alt="Jessi Hannon"
        width="250"
      />

      <p>
        I am a software developer with interests in
        web development, database systems, and
        mobile application development.
      </p>

      <a
        href="files/JessiHannonResume.pdf"
        target="_blank"
        rel="noreferrer"
      >
        View Resume
      </a>
    </div>
  );
}

export default About;