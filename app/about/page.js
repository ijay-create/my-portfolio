import Image from "next/image";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import profilePic from "../../public/profile.jpg";

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <section style={{ textAlign: "center", padding: "3rem" }}>
        <Image
          src={profilePic}
          alt="Profile Picture"
          width={200}
          height={200}
          style={{ borderRadius: "50%" }}
        />
        <h2>About Me</h2>
        <p>
          I'm Ijeoma, a passionate frontend developer who loves crafting
          interactive and modern web experiences using React and Next.js.
        </p>
      </section>
      <Footer />
    </>
  );
};

export default AboutPage;
