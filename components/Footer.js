const Footer = () => {
  return (
    <footer
      style={{
        background: "#222",
        color: "#fff",
        textAlign: "center",
        padding: "1rem",
        marginTop: "3rem",
      }}
    >
      <p>© {new Date().getFullYear()} Ijay. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
