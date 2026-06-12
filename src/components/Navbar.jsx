import { Link } from "react-router-dom";
import Logo from "./Logo";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.logoSection}>
        <Logo />
      </div>

      <div style={styles.links}>
        <Link style={styles.link} to="/">
          Home
        </Link>

        <Link style={styles.link} to="/about">
          About Me
        </Link>

        <Link style={styles.link} to="/projects">
          Projects
        </Link>

        <Link style={styles.link} to="/services">
          Services
        </Link>

        <Link style={styles.link} to="/references">
          References
        </Link>

        <Link style={styles.link} to="/contact">
          Contact
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    backgroundColor: "#39094d",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logoSection: {
    display: "flex",
    alignItems: "center",
  },

  links: {
    display: "flex",
    gap: "25px",
  },

  link: {
    color: "#d0b0e6",
    textDecoration: "none",
    fontWeight: "600",
    fontSize: "16px",
  },
};

export default Navbar;