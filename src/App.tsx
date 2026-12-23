import Navigation from "./components/Navigation";
import { HeroContext, useHeroText } from "./cms/hero";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
export default function App() {
  const { text } = useHeroText();
  useEffect(() => {
    const scroll = new Lenis({
      autoRaf: true,
      lerp: 0.072,
      virtualScroll: ({ event, deltaY }) => {
        // Discard leftover momentum when the wheel changes direction.
        if (
          event.type === "wheel" &&
          scroll.isScrolling === "smooth" &&
          (scroll.targetScroll - scroll.animatedScroll) * deltaY < 0
        ) {
          scroll.scrollTo(window.scrollY, { immediate: true });
        }
        return true;
      },
      prevent: (node) =>
        node instanceof HTMLDialogElement ||
        (node instanceof HTMLTextAreaElement &&
          node.scrollHeight > node.clientHeight),
    });
    // Cancel pending wheel inertia before the browser follows a section link.
    function onNavigate(event: MouseEvent) {
      if (
        scroll.isScrolling === "smooth" &&
        event.target instanceof Element &&
        event.target.closest('a[href^="#"], .slide-control')
      ) {
        scroll.scrollTo(window.scrollY, { immediate: true });
      }
    }
    document.addEventListener("click", onNavigate, true);
    return () => {
      document.removeEventListener("click", onNavigate, true);
      scroll.destroy();
    };
  }, []);

  useEffect(() => {
    // The browser can resolve a fragment before React mounts its target.
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const frame = requestAnimationFrame(() =>
      target.scrollIntoView({ behavior: "instant" }),
    );
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <HeroContext.Provider value={text}>
        <main>
          <Hero />
          <About />
          <Projects>
            <Education />
            <Skills />
          </Projects>
        </main>
      </HeroContext.Provider>
    </MotionConfig>
  );
}
