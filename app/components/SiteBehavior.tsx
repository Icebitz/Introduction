"use client";

import { useEffect } from "react";

export function SiteBehavior() {
  useEffect(() => {
    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("progressBar");
    const nav = document.getElementById("primaryNav");
    const menuToggle = document.getElementById("menuToggle");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cleanups: Array<() => void> = [];

    if (nav && menuToggle) {
      const navLinks = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];

      const setMenu = (open: boolean) => {
        nav.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("nav-open", open);
      };

      const onToggle = () => setMenu(!nav.classList.contains("open"));
      menuToggle.addEventListener("click", onToggle);
      cleanups.push(() => menuToggle.removeEventListener("click", onToggle));

      const onNavClick = () => setMenu(false);
      navLinks.forEach((link) => link.addEventListener("click", onNavClick));
      cleanups.push(() => navLinks.forEach((link) => link.removeEventListener("click", onNavClick)));

      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          setMenu(false);
          menuToggle.focus();
        }
      };
      document.addEventListener("keydown", onKey);
      cleanups.push(() => document.removeEventListener("keydown", onKey));

      const onDocClick = (event: MouseEvent) => {
        if (!nav.classList.contains("open")) return;
        const target = event.target;
        if (!(target instanceof Node)) return;
        if (nav.contains(target) || menuToggle.contains(target)) return;
        setMenu(false);
      };
      document.addEventListener("click", onDocClick);
      cleanups.push(() => document.removeEventListener("click", onDocClick));

      const onResize = () => {
        if (window.innerWidth > 880) setMenu(false);
      };
      window.addEventListener("resize", onResize);
      cleanups.push(() => window.removeEventListener("resize", onResize));

      const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute("href") || ""))
        .filter((section): section is HTMLElement => section instanceof HTMLElement && section.id !== "top");

      if ("IntersectionObserver" in window && sections.length) {
        const hero = document.querySelector(".hero");
        const clearActive = () => navLinks.forEach((link) => link.classList.remove("active"));
        const spy = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              if (entry.target === hero) {
                clearActive();
                return;
              }
              const id = `#${(entry.target as HTMLElement).id}`;
              navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === id);
              });
            });
          },
          { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
        );
        sections.forEach((section) => spy.observe(section));
        if (hero) spy.observe(hero);
        cleanups.push(() => spy.disconnect());
      }
    }

    if (header && progressBar) {
      let ticking = false;
      const onScroll = () => {
        const y = window.scrollY;
        header.classList.toggle("scrolled", y > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressBar.style.width = `${pct * 100}%`;
        ticking = false;
      };
      const onScrollEvent = () => {
        if (!ticking) {
          window.requestAnimationFrame(onScroll);
          ticking = true;
        }
      };
      window.addEventListener("scroll", onScrollEvent, { passive: true });
      onScroll();
      cleanups.push(() => window.removeEventListener("scroll", onScrollEvent));
    }

    const revealEls = [...document.querySelectorAll<HTMLElement>(".reveal")];
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      revealEls.forEach((el) => revealObserver.observe(el));
      cleanups.push(() => revealObserver.disconnect());
    }

    const copyBtn = document.getElementById("copyEmail");
    const copyLabel = copyBtn?.querySelector("span");
    let copyTimer = 0;
    if (copyBtn instanceof HTMLButtonElement && copyLabel) {
      const onCopy = async () => {
        const email = copyBtn.dataset.email || "";
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
        }
        copyLabel.textContent = "Copied";
        copyBtn.classList.add("copied");
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyLabel.textContent = "Copy email";
          copyBtn.classList.remove("copied");
        }, 2000);
      };
      copyBtn.addEventListener("click", onCopy);
      cleanups.push(() => {
        copyBtn.removeEventListener("click", onCopy);
        window.clearTimeout(copyTimer);
      });
    }

    if (!reduceMotion) {
      const glow = document.querySelector<HTMLElement>(".hero-glow");
      if (glow) {
        let raf = 0;
        const onParallax = () => {
          if (raf) return;
          raf = window.requestAnimationFrame(() => {
            const y = window.scrollY;
            if (y < window.innerHeight * 1.2) {
              glow.style.transform = `translate(-50%, ${y * 0.18}px)`;
            }
            raf = 0;
          });
        };
        window.addEventListener("scroll", onParallax, { passive: true });
        cleanups.push(() => {
          window.removeEventListener("scroll", onParallax);
          if (raf) window.cancelAnimationFrame(raf);
        });
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
