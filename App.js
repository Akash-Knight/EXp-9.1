import React from "react";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🚀 React App Dockerized Successfully!</h1>
      <p style={styles.text}>
        This React application is running inside a Docker container using a <b>multi-stage build</b>.
      </p>
      <p style={styles.text}>
        <b>Stage 1:</b> Build with Node.js<br />
        <b>Stage 2:</b> Serve with Nginx
      </p>
      <footer style={styles.footer}>
        <small>Section 625 B • Experiment 9.1 • Docker + React</small>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    marginTop: "15vh",
    color: "#333",
  },
  heading: {
    color: "#007bff",
  },
  text: {
    fontSize: "1.1rem",
    marginTop: "1rem",
  },
  footer: {
    marginTop: "3rem",
    color: "#777",
  },
};

export default App;
