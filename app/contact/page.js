import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const ContactPage = () => {
  return (
    <>
      <Navbar />
      <section style={{ textAlign: "center", padding: "3rem" }}>
        <h2>Contact Me</h2>
        <p>You can reach out to me at:</p>
        <p>
          <strong>Email:</strong> ijeomamba640@gmail.com
        </p>
        <p>
          <strong>LinkedIn:</strong> linkedin.com/in/ijay
        </p>
      </section>
      <Footer />
    </>
  );
};

export default ContactPage;
