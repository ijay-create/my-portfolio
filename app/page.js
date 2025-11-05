import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const HomePage = () => {
  return (
    <>
      <Navbar />
      <main style={{ textAlign: "center", padding: "3rem" }}>
        <h1>Hi, I'm Ijeoma</h1>
        <p>Software Developer | React | Next.js</p>
        <Link href="/projects">
          <button style={{ marginTop: "1rem", padding: "0.5rem 1rem" }}>
            View My Work
          </button>
        </Link>
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
