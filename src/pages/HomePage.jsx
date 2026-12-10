import { ArrowRight } from "lucide-react";
import Hero from "../components/home/Hero";
import Section from "../components/shared/Section";
import Highlights from "../components/home/Highlights";
import TechMarquee from "../components/home/TechMarquee";
import Research from "../components/home/Research";
import Experience from "../components/home/Experience";
import Education from "../components/home/Education";
import GitHubActivity from "../components/home/GitHubActivity";
import SocialLinks from "../components/home/SocialLinks";
import ProjectCard from "../components/shared/ProjectCard";
import { about, profile, projects } from "../data/site";

export default function HomePage({ navigate }) {
  const firstName = profile.name.split(" ")[0];
  const featured = projects.filter((p) => p.featured).slice(0, 2);

  return (
    <div className="mx-auto max-w-[57rem] px-3 pb-10 sm:px-6">
      <div className="dashed-card space-y-16 p-4 pb-10 sm:space-y-20 sm:p-10">
        <Hero navigate={navigate} />

        <Section id="highlights">
          <Highlights />
        </Section>

        <Section id="about" title={`Who is ${firstName}?`}>
          <div className="prose-soft space-y-4 text-[1.08rem] leading-[1.75] text-ink-soft">
            {about.map((para) => (
              <p key={para} dangerouslySetInnerHTML={{ __html: para }} />
            ))}
          </div>
        </Section>

        <Section id="stack" title="Tech Stack">
          <TechMarquee />
        </Section>

        <Section id="research" title="Research & Patent">
          <Research />
        </Section>

        <Section id="experience" title="Experience">
          <Experience />
        </Section>

        <Section id="projects" title="Featured Projects">
          <div className="grid gap-5">
            {featured.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                navigate("/projects");
              }}
              className="btn-light"
            >
              See all {projects.length} projects <ArrowRight size={16} />
            </a>
          </div>
        </Section>

        <Section id="education" title="Education">
          <Education />
        </Section>

        <Section id="activity" title="GitHub Activity">
          <GitHubActivity />
        </Section>

        <Section id="links">
          <SocialLinks navigate={navigate} />
        </Section>
      </div>
    </div>
  );
}
