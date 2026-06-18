import Image from "next/image";
import { Icon } from "@/components/Icon";
import { Clock } from "@/components/Clock";
import { Stage } from "@/components/Stage";
import { ThemeTile } from "@/components/ThemeTile";

const WORK = [
  { id: "bw-1", title: "Project One", year: "2025" },
  { id: "bw-2", title: "Project Two", year: "2024" },
  { id: "bw-3", title: "Project Three", year: "2024" },
];

export default function Home() {
  return (
    <Stage>
      <div className="tile-grid">
        {/* intro */}
        <div className="tile intro c2 r2">
          <div className="tile__k">
            <Icon name="user" /> Profile
          </div>
          <h1 className="intro__name">
            L Sendy Dwi A
          </h1>
          <p className="intro__role">
            Software engineer — building things, exploring possibilities, always
            discovering.
          </p>
          <div className="spacer" />
          <div className="footline">
            <span>Est. 1995</span>
            <span>Working and Exploring ✳</span>
          </div>
        </div>

        {/* photo */}
        <div className="tile photo c2 r2">
          <Image
            className="photo__img"
            src="/img/profile.png"
            alt="L Sendy Dwi A"
            fill
            sizes="(max-width: 880px) 100vw, 560px"
            priority
          />
        </div>

        {/* location */}
        <div className="tile mini">
          <div className="tile__k">
            <Icon name="pin" /> Based in
          </div>
          <div className="now__title">Tangerang</div>
          <div className="now__meta">Indonesia</div>
        </div>

        {/* clock */}
        <div className="tile mini">
          <Clock />
        </div>

        {/* stat */}
        <div className="tile mini">
          <div className="tile__k">
            <Icon name="spark" /> Currently
          </div>
          <div className="stat__big">∞</div>
          <div className="stat__lbl">ideas in the works</div>
        </div>

        {/* now playing */}
        <div className="tile mini">
          <div className="tile__k">
            <Icon name="note" /> Now playing
          </div>
          <div className="now__title">
            Song title
            <span className="eq">
              <span />
              <span />
              <span />
              <span />
            </span>
          </div>
          <div className="now__meta">Artist — edit me</div>
        </div>

        {/* theme switcher tile */}
        <ThemeTile />

        {/* about */}
        <div className="tile about c2">
          <div className="tile__k">
            <Icon name="star" /> About
          </div>
          <p className="lead">A dad who loves to build.</p>
          <p>
            Being a father is what fills me most; it keeps me grounded and
            reminds me why I build. The rest of my time goes to turning ideas
            into things people actually use, with care for clean code and
            thoughtful design.
          </p>
        </div>

        {/* work tiles */}
        {WORK.map((w) => (
          <div className="tile work" key={w.id}>
            <div className="work__placeholder">Image</div>
            <div className="work__cap">
              <b>{w.title}</b>
              <span>{w.year} ↗</span>
            </div>
          </div>
        ))}

        {/* links */}
        <div className="tile links">
          <div className="tile__k">
            <Icon name="link" /> Elsewhere
          </div>
          <div className="links__row">
            <a href="mailto:lsendydwia@gmail.com">
              Email <span className="ar">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/lsendydwia/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span className="ar">↗</span>
            </a>
            <a
              href="https://www.instagram.com/lsendydwia/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram <span className="ar">↗</span>
            </a>
          </div>
        </div>
      </div>
    </Stage>
  );
}
