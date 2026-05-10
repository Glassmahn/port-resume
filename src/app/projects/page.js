import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import projects from "@/data/projects";

export const metadata = {
  title: "Projects | GlassMan",
  description:
    "A collection of projects by GlassMan — from full-stack web apps to on-chain protocols.",
};

export default function ProjectsPage() {
  const deployed = projects.filter((p) => p.deployed);

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24">
        <section className="section-pad px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs text-accent font-medium uppercase tracking-wider mb-2">
              Projects
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-text mb-4 leading-tight">
              All Projects
            </h1>
            <p className="text-muted text-sm mb-14 max-w-lg leading-relaxed">
              A curated selection of things I&apos;ve built — from full-stack
              apps to on-chain protocols. Only projects with live demos are
              featured.
            </p>
            {deployed.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {deployed.map((project, i) => (
                  <ProjectCard key={i} project={project} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-muted text-sm">No deployed projects yet.</p>
                <p className="text-muted/50 text-xs mt-2">
                  Check back soon or visit{" "}
                  <a href="https://github.com/Glassmahn" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                    GitHub
                  </a>
                  .
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
