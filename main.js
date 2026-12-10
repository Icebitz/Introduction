(function () {
  var header = document.getElementById("siteHeader");
  var progressBar = document.getElementById("progressBar");
  var nav = document.getElementById("primaryNav");
  var menuToggle = document.getElementById("menuToggle");
  var year = document.getElementById("year");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (year) year.textContent = String(new Date().getFullYear());

  if (nav && menuToggle) {
    var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));

    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };

    menuToggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!nav.classList.contains("open")) return;
      var target = event.target;
      if (!(target instanceof Node)) return;
      if (nav.contains(target) || menuToggle.contains(target)) return;
      setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 880) setMenu(false);
    });

    var sections = navLinks
      .map(function (link) {
        return document.querySelector(link.getAttribute("href") || "");
      })
      .filter(function (section) {
        return section instanceof HTMLElement && section.id !== "top";
      });

    if ("IntersectionObserver" in window && sections.length) {
      var hero = document.querySelector(".hero");
      var clearActive = function () {
        navLinks.forEach(function (link) {
          link.classList.remove("active");
        });
      };
      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            if (entry.target === hero) {
              clearActive();
              return;
            }
            var id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      sections.forEach(function (section) {
        spy.observe(section);
      });
      if (hero) spy.observe(hero);
    }
  }

  if (header && progressBar) {
    var ticking = false;
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle("scrolled", y > 24);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.width = pct * 100 + "%";
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          window.requestAnimationFrame(onScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    onScroll();
  }

  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  var copyBtn = document.getElementById("copyEmail");
  var copyLabel = copyBtn ? copyBtn.querySelector("span") : null;
  var copyTimer = 0;
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "";
      var done = function () {
        copyLabel.textContent = "Copied";
        copyBtn.classList.add("copied");
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyLabel.textContent = "Copy email";
          copyBtn.classList.remove("copied");
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done).catch(function () {
          fallbackCopy(email);
          done();
        });
      } else {
        fallbackCopy(email);
        done();
      }
    });
  }

  function fallbackCopy(email) {
    var temp = document.createElement("textarea");
    temp.value = email;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }

  if (!reduceMotion) {
    var glow = document.querySelector(".hero-glow");
    if (glow) {
      var raf = 0;
      window.addEventListener(
        "scroll",
        function () {
          if (raf) return;
          raf = window.requestAnimationFrame(function () {
            var y = window.scrollY;
            if (y < window.innerHeight * 1.2) {
              glow.style.transform = "translate(-50%, " + y * 0.18 + "px)";
            }
            raf = 0;
          });
        },
        { passive: true }
      );
    }
  }
})();
