import Image from "next/image";
import Link from "next/link";

const ProjectCard = ({ title, image, link }) => {
  return (
    <div
      style={{
        width: "250px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <Image src={image} alt={title} width={250} height={150} />
      <h3>{title}</h3>
      <Link href={link}>
        <button style={{ margin: "0.5rem 0", padding: "0.5rem 1rem" }}>
          View
        </button>
      </Link>
    </div>
  );
};

export default ProjectCard;
