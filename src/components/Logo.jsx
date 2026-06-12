function Logo() {
  return (
    <div style={styles.logoContainer}>
      <div style={styles.diamond}>
        <span style={styles.text}>JH</span>
      </div>
    </div>
  );
}

const styles = {
  logoContainer: {
    padding: "10px",
  },

  diamond: {
    width: "70px",
    height: "70px",
    border: "4px solid #d0b0e6",
    backgroundColor: "#5a1877",
    transform: "rotate(45deg)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    transform: "rotate(-45deg)",
    color: "#d0b0e6",
    fontSize: "45px",
    fontWeight: "bold",
    fontFamily: "Arial, sans-serif",
  },
};

export default Logo;