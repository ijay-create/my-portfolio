import Image from "next/image";

const Projects = () => {
  return (
    <main className="flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">My Projects</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Project 1 */}
        <div className="flex flex-col items-center">
          <Image
            src="/profile1.png"   // ✅ image in public folder
            width={250}
            height={250}
            alt="Project 1"
            className="rounded-lg shadow-md"
          />
          <h2 className="mt-4 text-xl font-semibold">Project One</h2>
          <p className="text-gray-600 mt-1">A brief description of the first project.</p>
        </div>

        {/* Project 2 */}
        <div className="flex flex-col items-center">
          <Image
            src="/profile2.png"   // ✅ second image in public folder
            width={250}
            height={250}
            alt="Project 2"
            className="rounded-lg shadow-md"
          />
          <h2 className="mt-4 text-xl font-semibold">Project Two</h2>
          <p className="text-gray-600 mt-1">A brief description of the second project.</p>
        </div>
      </div>
    </main>
  );
};

export default Projects;
