import Link from "next/link";

const Navbar = () => {
  return (
    <nav
      style={{
        background: "#222",
        color: "#fff",
        padding: "1rem",
        textAlign: "center",
      }}
    >
      <Link href="/" style={{ margin: "0 1rem" }}>
        Home
      </Link>
      <Link href="/about" style={{ margin: "0 1rem" }}>
        About
      </Link>
      <Link href="/projects" style={{ margin: "0 1rem" }}>
        Projects
      </Link>
      <Link href="/contact" style={{ margin: "0 1rem" }}>
        Contact
      </Link>
    </nav>
  );
};

export default Navbar;
