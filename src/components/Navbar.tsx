import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";
import { smootherStore } from "./utils/smootherStore";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    smootherStore.smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smootherStore.smoother.scrollTop(0);
    smootherStore.smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const elem = e.currentTarget as HTMLAnchorElement;
          const section = elem.getAttribute("data-href");
          smootherStore.smoother?.scrollTo(section, true, "top top");
        }
      });
    });

    const progress = document.querySelector(
      ".nav-progress-bar"
    ) as HTMLDivElement | null;
    const updateProgress = () => {
      if (!progress) return;
      const doc = document.documentElement;
      const scrollTop = doc.scrollTop || window.scrollY || 0;
      const scrollHeight = doc.scrollHeight - doc.clientHeight;
      const pct =
        scrollHeight <= 0
          ? 0
          : Math.min(1, Math.max(0, scrollTop / scrollHeight));
      gsap.to(progress, { scaleX: pct, duration: 0.2, ease: "power2.out" });
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    const resizeHandler = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", resizeHandler);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          RG
        </a>
        <a
          href="mailto:ritikgehlot2007@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          ritikgehlot2007@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#tech" href="#tech">
              <HoverLinks text="STACK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>
      <div className="nav-progress" aria-hidden="true">
        <div className="nav-progress-bar" />
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
