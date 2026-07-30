import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./Navbar.css";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const navRef = useRef(null);
  const [activeId, setActiveId] = useState("home");

  // Navbar animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".navbar > *", {
        y: -60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power4.out",
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Highlight active section while scrolling
  useEffect(() => {
    const sections = NAV_LINKS
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Smooth scroll to section
  const handleNavClick = (e, id) => {
    e.preventDefault();

    console.log(id);

    const target = document.getElementById(id);
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActiveId(id);
  };

  return (
    <nav className="navbar" ref={navRef}>
      <div className="logo">
        Rushikesh <span>Gunde</span>
      </div>

      <ul className="nav-links">
        {NAV_LINKS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={activeId === id ? "active" : ""}
              onClick={(e) => handleNavClick(e, id)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div>
        <button
          className="hire-btn"
          onClick={(e) => handleNavClick(e, "contact")}
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
} 