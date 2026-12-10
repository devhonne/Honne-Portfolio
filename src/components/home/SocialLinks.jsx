import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { FileText, Mail } from "lucide-react";
import { profile } from "../../data/site";

const items = [
  { label: "GitHub", href: profile.links.github, Icon: SiGithub },
  { label: "LinkedIn", href: profile.links.linkedin, Icon: FaLinkedin },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  { label: "Resume", href: "/resume", Icon: FileText, internal: true },
];

export default function SocialLinks({ navigate }) {
  return (
    <ul className="flex flex-wrap justify-center gap-3 sm:gap-4">
      {items.map(({ label, href, Icon, internal }) => {
        const external = !internal && !href.startsWith("mailto:");
        return (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              {...(internal && navigate
                ? {
                    onClick: (e) => {
                      e.preventDefault();
                      navigate(href);
                    },
                  }
                : {})}
              className="liquid-glass flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-[0.95rem] font-semibold text-ink"
            >
              <Icon size={18} aria-hidden="true" /> {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
