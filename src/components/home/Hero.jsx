import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import CoverArt from "../shared/CoverArt";
import Avatar from "../shared/Avatar";
import EmailPill from "../shared/EmailPill";
import { GlossButton, ShimmerButton } from "../ui/Buttons";
import { profile } from "../../data/site";

function useTypewriter(words, { type = 85, erase = 45, hold = 1500 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? erase : type;
    if (!deleting && text === word) delay = hold;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, type, erase, hold]);

  return text;
}

export default function Hero({ navigate }) {
  const typed = useTypewriter(profile.roles);

  return (
    <section aria-labelledby="hero-name">
      <div className="relative h-44 overflow-hidden rounded-2xl sm:h-64">
        <CoverArt />
      </div>

      {/* Phones: picture, then name and bio, then the buttons.
          Wider screens: picture with the name right under it on the left,
          buttons on the right. */}
      <div className="grid px-1 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-6">
        <div className="-mt-16 ml-3 sm:-mt-20 sm:ml-8 lg:col-start-1 lg:row-start-1">
          <Avatar />
        </div>

        <div className="mt-4 lg:col-start-1 lg:row-start-2 lg:mt-3">
          <h1 id="hero-name" className="flex items-center gap-2 font-serif text-[2.6rem] leading-none tracking-tight text-ink sm:text-5xl">
            {profile.name}
            <BadgeCheck className="mt-1 h-6 w-6 shrink-0 text-sky-500" aria-label="Verified" />
          </h1>
          <p className="mt-3 h-9 text-[1.6rem] font-medium text-accent sm:text-[1.85rem]" aria-live="polite">
            {typed}
            <span className="caret ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-1 bg-accent" aria-hidden="true" />
          </p>
          <p className="mt-2 text-[0.95rem] text-muted">{profile.tagline}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[0.95rem] text-muted">
            <MapPin size={15} /> {profile.location}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-4 lg:items-end">
          <div className="grid grid-cols-2 gap-2.5 lg:flex lg:gap-3">
            <GlossButton
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                navigate("/projects");
              }}
              className="max-sm:px-3 max-sm:text-sm"
            >
              View Projects <ArrowRight size={16} />
            </GlossButton>
            <ShimmerButton
              href="/resume"
              onClick={(e) => {
                e.preventDefault();
                navigate("/resume");
              }}
              className="max-sm:px-3 max-sm:text-sm"
            >
              View Resume <ArrowRight size={16} />
            </ShimmerButton>
          </div>
          <EmailPill email={profile.email} className="self-start lg:self-end" />
        </div>
      </div>
    </section>
  );
}
