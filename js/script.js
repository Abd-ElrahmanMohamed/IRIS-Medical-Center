/* ============================================================
   IRIS MEDICAL CENTER — Main Script
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const addClass = (el, className) => el?.classList.add(className);
  const removeClass = (el, className) => el?.classList.remove(className);
  const toggleClass = (el, className, force) =>
    el?.classList.toggle(className, force);

  const initLoader = () => {
    const loader = $("loader");
    if (!loader) return;

    const hideLoader = () => addClass(loader, "hide");
    window.addEventListener("load", () => setTimeout(hideLoader, 500));
    setTimeout(hideLoader, 3000);
  };

  const initNavbar = () => {
    const navbar = $("navbar");
    const scrollTopBtn = $("scrollTop");
    const hamburger = $("hamburger");
    const navLinks = $("navLinks");
    const mobileNavOverlay = $("mobileNavOverlay");

    const closeMobileMenu = () => {
      removeClass(navLinks, "open");
      removeClass(mobileNavOverlay, "open");
      document.body.classList.remove("menu-open");

      if (hamburger) {
        const icon = hamburger.querySelector("i");
        if (icon) {
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-xmark");
        }
      }
    };

    const openMobileMenu = () => {
      addClass(navLinks, "open");
      addClass(mobileNavOverlay, "open");
      document.body.classList.add("menu-open");

      if (hamburger) {
        const icon = hamburger.querySelector("i");
        if (icon) {
          icon.classList.remove("fa-bars");
          icon.classList.add("fa-xmark");
        }
      }
    };

    const highlightActiveLink = () => {
      if (!navLinks) return;

      const currentPage =
        window.location.pathname.split("/").pop() || "index.html";
      navLinks.querySelectorAll("a").forEach((anchor) => {
        const href = anchor.getAttribute("href") || "";
        const linkPage = href.split("/").pop();
        const isActive =
          linkPage === currentPage ||
          (currentPage === "" && linkPage === "index.html") ||
          (currentPage === "index.html" && linkPage === "index.html");

        anchor.classList.toggle("active", isActive);
      });
    };

    const handleScrollTopBtn = () => {
      if (scrollTopBtn) {
        toggleClass(scrollTopBtn, "show", window.scrollY > 500);
      }
    };

    const onScroll = () => {
      if (navbar) {
        navbar.classList.toggle("scrolled", window.scrollY > 30);
      }
      handleScrollTopBtn();
      highlightActiveLink();
    };

    if (hamburger) {
      hamburger.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = navLinks?.classList.contains("open");
        if (isOpen) closeMobileMenu();
        else openMobileMenu();
      });
    }

    if (mobileNavOverlay) {
      mobileNavOverlay.addEventListener("click", (event) => {
        event.stopPropagation();
        closeMobileMenu();
      });
    }

    if (navLinks) {
      navLinks.querySelectorAll("a").forEach((anchor) => {
        anchor.addEventListener("click", (event) => {
          event.stopPropagation();
          closeMobileMenu();
        });
      });
    }

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (typeof window.scrollTo === "function") {
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        setTimeout(handleScrollTopBtn, 50);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) closeMobileMenu();
    });

    onScroll();
  };

  const initSearch = () => {
    const searchPanel = $("searchPanel");
    const searchToggle = $("searchToggle");
    const searchClose = $("searchClose");

    if (searchToggle && searchPanel) {
      searchToggle.addEventListener("click", () => {
        addClass(searchPanel, "open");
        setTimeout(() => searchPanel.querySelector("input")?.focus(), 200);
      });
    }

    if (searchClose && searchPanel) {
      searchClose.addEventListener("click", () =>
        removeClass(searchPanel, "open"),
      );
    }

    if (searchPanel) {
      searchPanel.addEventListener("click", (event) => {
        if (event.target === searchPanel) removeClass(searchPanel, "open");
      });
    }
  };

  const initTheme = () => {
    const themeToggle = $("themeToggle");
    const root = document.documentElement;
    let memoryTheme = null;

    const storeTheme = (value) => {
      memoryTheme = value;
      try {
        localStorage.setItem("iris-theme", value);
      } catch (error) {
        // Ignore storage errors in static environments.
      }
    };

    const getStoredTheme = () => {
      try {
        return localStorage.getItem("iris-theme") || memoryTheme;
      } catch (error) {
        return memoryTheme;
      }
    };

    const setDark = (dark) => {
      if (dark) {
        root.setAttribute("data-theme", "dark");
        if (themeToggle) {
          themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
      } else {
        root.removeAttribute("data-theme");
        if (themeToggle) {
          themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
      }
      storeTheme(dark ? "dark" : "light");
    };

    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const isDark = root.getAttribute("data-theme") === "dark";
        setDark(!isDark);
      });
    }

    const savedTheme = getStoredTheme();
    if (savedTheme === "dark") {
      setDark(true);
    }
  };

  const initLanguageSwitch = () => {
    const langSwitch = $("langSwitch");
    if (!langSwitch) return;

    langSwitch.addEventListener("click", () => {
      const html = document.documentElement;
      if (html.getAttribute("lang") === "ar") {
        html.setAttribute("lang", "en");
        alert("النسخة الإنجليزية قيد التطوير حاليًا. سيتم إطلاقها قريبًا.");
        html.setAttribute("lang", "ar");
      }
    });
  };

  const initReveal = () => {
    const revealElements = document.querySelectorAll("[data-aos]");
    if (!revealElements.length) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const element = entry.target;
              const delay = element.getAttribute("data-aos-delay") || 0;
              setTimeout(() => element.classList.add("aos-in"), delay);
              observer.unobserve(element);
            }
          });
        },
        { threshold: 0.15 },
      );

      revealElements.forEach((element) => observer.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add("aos-in"));
    }
  };

  const initCounters = () => {
    const counters = document.querySelectorAll(".counter");
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  };

  const animateCounter = (element) => {
    const target = parseInt(element.getAttribute("data-target"), 10);
    const duration = 1800;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      element.textContent = value.toLocaleString("ar-EG");

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        element.textContent = target.toLocaleString("ar-EG");
      }
    };

    requestAnimationFrame(tick);
  };

  const initTestimonials = () => {
    const slides = document.querySelectorAll(".testi-slide");
    const dots = document.querySelectorAll(".testi-dots button");
    if (!slides.length || !dots.length) return;

    let currentIndex = 0;
    const slider = document.querySelector(".testi-slider");

    const showSlide = (index) => {
      slides.forEach((slide) => slide.classList.remove("active"));
      dots.forEach((dot) => dot.classList.remove("active"));
      slides[index].classList.add("active");
      dots[index].classList.add("active");
      currentIndex = index;
    };

    dots.forEach((dot) => {
      dot.addEventListener("click", () =>
        showSlide(parseInt(dot.dataset.i, 10)),
      );
    });

    let timer = setInterval(
      () => showSlide((currentIndex + 1) % slides.length),
      5500,
    );

    slider?.addEventListener("mouseenter", () => clearInterval(timer));
    slider?.addEventListener("mouseleave", () => {
      timer = setInterval(
        () => showSlide((currentIndex + 1) % slides.length),
        5500,
      );
    });
  };

  const initFaq = () => {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const trigger = item.querySelector(".faq-q");
      if (!trigger) return;

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        document
          .querySelectorAll(".faq-item")
          .forEach((faqItem) => faqItem.classList.remove("open"));
        if (!isOpen) item.classList.add("open");
      });
    });
  };

  const initLightbox = () => {
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
    const lightbox = $("lightbox");
    const lightboxImg = $("lightboxImg");
    if (!galleryItems.length || !lightbox || !lightboxImg) return;

    const images = galleryItems
      .map((item) => item.querySelector("img"))
      .filter(Boolean);

    if (!images.length) return;

    let activeIndex = 0;

    const openLightbox = (index) => {
      activeIndex = index;
      const image = images[index];
      lightboxImg.src = image.src;
      lightboxImg.alt = image.alt;
      addClass(lightbox, "open");
    };

    images.forEach((image, index) => {
      image
        .closest(".gallery-item")
        ?.addEventListener("click", () => openLightbox(index));
    });

    $("lightboxClose")?.addEventListener("click", () =>
      removeClass(lightbox, "open"),
    );
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) removeClass(lightbox, "open");
    });

    $("lightboxNext")?.addEventListener("click", () =>
      openLightbox((activeIndex + 1) % images.length),
    );
    $("lightboxPrev")?.addEventListener("click", () =>
      openLightbox((activeIndex - 1 + images.length) % images.length),
    );

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("open")) return;
      if (event.key === "Escape") removeClass(lightbox, "open");
      if (event.key === "ArrowLeft")
        openLightbox((activeIndex - 1 + images.length) % images.length);
      if (event.key === "ArrowRight")
        openLightbox((activeIndex + 1) % images.length);
    });
  };

  const initModals = () => {
    const apptModal = $("appointmentModal");
    const callModal = $("callModal");
    if (!apptModal) return;

    const openers = [
      $("openAppointmentTop"),
      $("openAppointmentHero"),
      ...document.querySelectorAll(".open-appointment"),
    ];

    openers.forEach((button) => {
      button?.addEventListener("click", () => addClass(apptModal, "open"));
    });

    $("modalClose")?.addEventListener("click", () =>
      removeClass(apptModal, "open"),
    );
    apptModal.addEventListener("click", (event) => {
      if (event.target === apptModal) removeClass(apptModal, "open");
    });

    if (callModal) {
      document.querySelectorAll(".open-call-modal").forEach((button) => {
        button.addEventListener("click", () => addClass(callModal, "open"));
      });

      callModal
        .querySelector(".modal-close")
        ?.addEventListener("click", () => removeClass(callModal, "open"));
      callModal.addEventListener("click", (event) => {
        if (event.target === callModal) removeClass(callModal, "open");
      });
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        removeClass(apptModal, "open");
        removeClass(callModal, "open");
      }
    });

    $("appointmentForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      removeClass(apptModal, "open");
      showToast("تم استلام طلب الحجز بنجاح، سيتواصل معك فريقنا قريبًا.");
      event.target.reset();
    });

    $("contactForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      showToast("تم إرسال رسالتك بنجاح، شكرًا لتواصلك معنا.");
      event.target.reset();
    });
  };

  const showToast = (message) => {
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(20px);
      background: #0E7490; color: #fff; padding: 16px 28px; border-radius: 999px;
      font-weight: 700; font-size: 14px; z-index: 2000; box-shadow: 0 10px 30px rgba(14,116,144,.35);
      opacity: 0; transition: all .4s cubic-bezier(.16,1,.3,1);
    `;

    document.body.appendChild(toast);
    requestAnimationFrame(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateX(-50%) translateY(0)";
    });

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-50%) translateY(20px)";
      setTimeout(() => toast.remove(), 400);
    }, 3200);
  };

  const initCookieConsent = () => {
    const cookieBar = $("cookieBar");
    if (!cookieBar) return;

    let cookieChoiceMade = false;
    try {
      cookieChoiceMade = !!localStorage.getItem("iris-cookie-consent");
    } catch (error) {
      // Ignore storage errors.
    }

    if (!cookieChoiceMade) {
      setTimeout(() => addClass(cookieBar, "show"), 1600);
    }

    $("cookieAccept")?.addEventListener("click", () => {
      removeClass(cookieBar, "show");
      try {
        localStorage.setItem("iris-cookie-consent", "accepted");
      } catch (error) {
        // Ignore storage errors.
      }
    });

    $("cookieDecline")?.addEventListener("click", () => {
      removeClass(cookieBar, "show");
      try {
        localStorage.setItem("iris-cookie-consent", "declined");
      } catch (error) {
        // Ignore storage errors.
      }
    });
  };

  initLoader();
  initNavbar();
  initSearch();
  initTheme();
  initLanguageSwitch();
  initReveal();
  initCounters();
  initTestimonials();
  initFaq();
  initLightbox();
  initModals();
  initCookieConsent();
});
