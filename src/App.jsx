import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import ExperienceAndInternships from "./components/ExperienceAndInternships";
import CursorGlow from "./components/CursorGlow";
import ProjectDetails from "./project/ProjectDetails";
import { useEffect, useState } from "react";

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 }
    );

    document.querySelectorAll("section").forEach((s) =>
      observer.observe(s)
    );

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <CursorGlow />

      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen text-text font-sans">
              <Navbar active={active} />
              <main className="space-y-24">
                <section id="home"><Hero /></section>
                <section id="about"><About /></section>
                <section id="experience"> <ExperienceAndInternships /></section>
                <section id="portfolio"><Projects /></section>
                <section id="contact"><Contact /></section>
              </main>
            </div>
          }
        />

        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </>
  );
}
