import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page">
        <br></br>
      <h1>Welcome to my professional portfolio site</h1>

      <p>
        I am a dedicated software developer ready to help your business with user-friendly websites and applications.
      </p>
    <br></br>
      <h2>Mission Statement</h2>

      <p>
        My mission is to create innovative software solutions
        that solve real-world problems while continuously
        learning and growing as a developer.
      </p>
    <br></br>
      <Link to="/about">
        <button>Learn More About Me</button>
      </Link>
    </div>
  );
}

export default Home;