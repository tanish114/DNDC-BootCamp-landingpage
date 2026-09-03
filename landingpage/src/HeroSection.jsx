import React, { useEffect, useRef, useState } from "react";
import rohitSir from "./assets/rohit-sir.webp";
import maheshSir from "./assets/mahesh-sir.jpeg";
const GOOGLE_SHEET_URL =
"https://script.google.com/macros/s/AKfycbwVn45g3EkJMJsG8GilG72cntlYoKYHFjeYz3zkoLBUIE-H91np88AgOLqH3a5lzn2I/exec"
const WHATSAPP_NUMBER = "917879645092";

const features = [
  "Live practical training — learn by doing, not just watching",
  "Real datasets & real projects for your portfolio",
  "Interview preparation & placement assistance",
];

const tools = [
  { name: "Excel", icon: "fa-solid fa-file-excel" },
  { name: "SQL", icon: "fa-solid fa-database" },
  { name: "Power BI", icon: "fa-solid fa-chart-pie" },
  { name: "Python", icon: "fa-brands fa-python" },
  { name: "ETL", icon: "fa-solid fa-shuffle" },
];

const mentors = [
  {
    name: "Rohit Sir",
    role: "Data Analytics Mentor",
    image: rohitSir,
    experience: "5+ Years",
    expertise: ["Excel", "SQL", "Power BI", "Python", "Statistics", "ETL"],
    description:
      "Every number tells a meaningful story. The real skill is knowing how to transform data into confident decisions.",
    icon: "fa-solid fa-chart-line",
  },
  {
    name: "Mahesh Sir",
    role: "Python Mentor",
    image: maheshSir,
    experience: "3+ Years",
    expertise: ["Python", "AI", "Machine Learning", "DSA", "TensorFlow", "OpenCV"],
    description:
      "The future belongs to those who question, experiment, and never stop learning every single day.",
    icon: "fa-brands fa-python",
  },
];

const stats = [
  {
    target: 3,
    prefix: "",
    suffix: " Months",
    label: "Fast-Track Duration",
    accent: true,
  },
  {
    target: null,
    prefix: " Affordable",
    suffix: " ",
    label: "One-Time Fee",
    accent: false,
  },
  {
    target: 5,
    prefix: "",
    suffix: " Tools",
    label: "Excel • SQL • Power BI • Python • ETL",
    accent: false,
  },
  {
    target: 100,
    prefix: "",
    suffix: "%",
    label: "Practical, Hands-On Learning",
    accent: true,
  },
];

const whyCards = [
  {
    icon: "fa-solid fa-stopwatch",
    title: "No 6–8 Month Wait",
    description:
      "Most courses stretch simple topics over months. We cut the fluff and teach exactly what analysts use daily — so you're job-ready in 90 days.",
  },
  {
    icon: "fa-solid fa-indian-rupee-sign",
    title: "Made Affordable",
    description:
      "Quality education shouldn't cost ₹50,000+. At ₹15,000 flat, this course is built for students & professionals on a budget.",
    strong: "₹15,000 flat",
  },
  {
    icon: "fa-solid fa-laptop-code",
    title: "100% Practical",
    description:
      "Every class is hands-on with real datasets, dashboards and case studies. You learn by building — not by watching endless theory.",
  },
];

const roadmap = [
  {
    number: "01",
    month: "Month 1",
    title: "Excel + SQL Foundations",
    description:
      "Advanced Excel (formulas, pivots, dashboards) and SQL from scratch — querying, joins, aggregations on real business databases.",
    tools: ["Excel", "SQL"],
  },
  {
    number: "02",
    month: "Month 2",
    title: "Python + ETL Pipelines",
    description:
      "Python for data analysis (Pandas, NumPy), data cleaning, and building practical ETL workflows to extract, transform & load data.",
    tools: ["Python", "ETL"],
  },
  {
    number: "03",
    month: "Month 3",
    title: "Power BI + Capstone Project",
    description:
      "Interactive dashboards & reports in Power BI, then a full end-to-end capstone project for your portfolio + interview prep.",
    tools: ["Power BI", "Project"],
  },
];

const audiences = [
  {
    number: "01",
    title: "Students & Freshers",
    description:
      "Start a data career fast without spending lakhs or waiting a year.",
  },
  {
    number: "02",
    title: "Working Professionals",
    description:
      "Tight schedule? Upskill in 3 months with flexible time slots.",
  },
  {
    number: "03",
    title: "Non-Tech Switchers",
    description:
      "From sales, HR or commerce — no coding background needed.",
  },
  {
    number: "04",
    title: "Budget Learners",
    description:
      "Get the same core skills of a ₹50K course — at just ₹15,000.",
  },
];

const urgencyPoints = [
  {
    icon: "fa-solid fa-hourglass-half",
    title: "Admission Freeze",
    description: "Closes when seat 30 is booked",
  },
  {
    icon: "fa-solid fa-user-tie",
    title: "Placement Support",
    description: "Interview prep for every student",
  },
  {
    icon: "fa-solid fa-bullseye",
    title: "1-on-1 Doubt Sessions",
    description: "Personal mentor guidance",
  },
];

const faqs = [
  {
    question: "Do I need any coding or technical background?",
    answer:
      "No. The course starts completely from scratch with Excel and SQL basics before moving to Python. Anyone from any background can join.",
  },
  {
    question: "Why is it only ₹15,000 when other courses cost ₹50,000+?",
    answer:
      "We removed the fluff — long theory modules, filler content and inflated pricing. You pay only for the practical skills companies actually hire for: Excel, SQL, Power BI, Python and ETL.",
  },
  {
    question: "How can a 3-month course cover what others teach in 6–8 months?",
    answer:
      "Most long courses stretch the same syllabus with slow pacing and extra theory. Our fast-track format is intensive and 100% hands-on, so you learn faster by working directly on real datasets and projects.",
  },
  {
    question: "Are classes live? What if I miss one?",
    answer:
      "Yes, all sessions are live and interactive. Recordings are shared after every class so you never fall behind.",
  },
  {
    question: "Will I get a certificate and placement help?",
    answer:
      "Yes. On completing your capstone project you receive a verified DNDC certificate, plus resume building, interview preparation and placement assistance.",
  },
  {
    question: "What happens after I fill the form?",
    answer:
      "Our team calls you in your chosen time slot, answers your questions, and books your free demo class. No payment is needed to attend the demo.",
  },
];

const formSlots = [
  "11AM - 1PM",
  "1PM - 4PM",
  "4PM - 7PM",
];


export default function HeroSection() {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  courseMode: "",
});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerName, setDrawerName] = useState("");
  const [drawerCourseMode, setDrawerCourseMode] = useState("");

  const [toast, setToast] = useState({
    visible: false,
    message: "",
    error: false,
  });

  const [counts, setCounts] = useState(
    stats.reduce((acc, stat) => {
      acc[stat.target] = 0;
      return acc;
    }, {})
  );

  const [progressVisible, setProgressVisible] = useState(false);

  const [scrollPct, setScrollPct] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [heroSpotlight, setHeroSpotlight] = useState({ x: 50, y: 30 });

  const revealObserverRef = useRef(null);
  const countObserverRef = useRef(null);
  const progressRef = useRef(null);

  /* =========================================================
     SCROLL PROGRESS + HEADER SHRINK (added, purely visual)
     ========================================================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollPct(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
      setHeaderScrolled(scrollTop > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleHeroMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setHeroSpotlight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  };

  const spawnRipple = (event) => {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");

    ripple.className = "dndc-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 650);
  };

  /* =========================================================
     FONT AWESOME
     ========================================================= */

  useEffect(() => {
    const fontAwesomeId = "dndc-font-awesome";

    if (!document.getElementById(fontAwesomeId)) {
      const link = document.createElement("link");
      link.id = fontAwesomeId;
      link.rel = "stylesheet";
      link.href =
        "https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css";
      document.head.appendChild(link);
    }

    const fontId = "dndc-jakarta-font";

    if (!document.getElementById(fontId)) {
      const preconnect = document.createElement("link");
      preconnect.rel = "preconnect";
      preconnect.href = "https://fonts.googleapis.com";
      document.head.appendChild(preconnect);

      const font = document.createElement("link");
      font.id = fontId;
      font.rel = "stylesheet";
      font.href =
        "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
      document.head.appendChild(font);
    }
  }, []);

  /* =========================================================
     SCROLL REVEAL
     ========================================================= */

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      });
      return;
    }

    revealObserverRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            revealObserverRef.current?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => {
      revealObserverRef.current.observe(element);
    });

    return () => revealObserverRef.current?.disconnect();
  }, []);

  /* =========================================================
     COUNT UP
     ========================================================= */

  useEffect(() => {
    const elements = document.querySelectorAll("[data-count-target]");

    if (!("IntersectionObserver" in window)) {
      const finalCounts = {};
      stats.forEach((stat) => {
        finalCounts[stat.target] = stat.target;
      });
      setCounts(finalCounts);
      return;
    }

    countObserverRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = Number(entry.target.dataset.countTarget);
          const duration = 1300;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const progress = Math.min(
              (currentTime - startTime) / duration,
              1
            );

            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(eased * target);

            setCounts((prev) => ({
              ...prev,
              [target]: currentValue,
            }));

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
          countObserverRef.current?.unobserve(entry.target);
        });
      },
      {
        threshold: 0.5,
      }
    );

    elements.forEach((element) => {
      countObserverRef.current.observe(element);
    });

    return () => countObserverRef.current?.disconnect();
  }, []);

  /* =========================================================
     PROGRESS BAR
     ========================================================= */

  useEffect(() => {
    if (!progressRef.current) return;

    if (!("IntersectionObserver" in window)) {
      setProgressVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setProgressVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.4,
      }
    );

    observer.observe(progressRef.current);

    return () => observer.disconnect();
  }, []);

  /* =========================================================
     BODY LOCK WHEN DRAWER IS OPEN
     ========================================================= */

  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  /* =========================================================
     ESCAPE KEY
     ========================================================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isDrawerOpen) {
        closeDrawer();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen]);

  /* =========================================================
     FORM
     ========================================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const showToast = (message, error = false) => {
    setToast({
      visible: true,
      message,
      error,
    });

    setTimeout(() => {
      setToast((previous) => ({
        ...previous,
        visible: false,
      }));
    }, 4000);
  };

  const handleSubmit = async (event) => {
  event.preventDefault();

  setIsSubmitting(true);

  try {
    const formBody = new URLSearchParams();

    formBody.append("name", formData.name);
    formBody.append("email", formData.email);
    formBody.append("phone", formData.phone);
    formBody.append("courseMode", formData.courseMode);

    await fetch(GOOGLE_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      body: formBody,
    });

    showToast("Registration successful! We will call you.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      courseMode: "",
    });

  } catch (error) {
    console.error("Form submit error:", error);

    showToast("Something went wrong. Please try again.", true);

  } finally {
    setIsSubmitting(false);
  }
};

  /* =========================================================
     SCROLL TO FORM
     ========================================================= */

  const scrollToForm = () => {
    const form = document.getElementById("registration-form");

    if (!form) return;

    form.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    form.style.borderColor = "rgba(255,102,0,0.8)";

    setTimeout(() => {
      form.style.borderColor = "";
    }, 1200);
  };

  /* =========================================================
     DRAWER
     ========================================================= */

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const sendWhatsAppRequest = () => {
  const name = drawerName.trim();

  if (!name || !drawerCourseMode) return;

  const message =
    "Hey, this is " +
    name +
    ". I want to know about the 3-month Data Analytics course. I am interested in the " +
    drawerCourseMode +
    " course.";

  const encoded = encodeURIComponent(message);

  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );

  const url = isMobile
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
    : `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;

  window.open(url, "_blank");

  closeDrawer();
};

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[#0b0f17] text-[#eef2f8] antialiased"
      style={{
        fontFamily:
          '"Plus Jakarta Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        paddingBottom: "72px",
      }}
    >
      {/* =====================================================
          CUSTOM KEYFRAMES
          ===================================================== */}

      <style>
        
        {`
        /* ---- Gen-Z animation layer (added on top, nothing removed) ---- */

        [data-reveal] {
          transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1) !important;
        }

        @keyframes dndc-gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .dndc-gradient-text {
          background: linear-gradient(90deg, #ff6600, #ffb066, #ff6600);
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: dndc-gradient-x 5s ease-in-out infinite;
        }

        @keyframes dndc-particle-drift {
          0% {
            transform: translate3d(0, 10px, 0) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 0.9;
          }
          85% {
            opacity: 0.5;
          }
          100% {
            transform: translate3d(0, -140px, 0) scale(1.1);
            opacity: 0;
          }
        }

        .dndc-particle {
          animation: dndc-particle-drift 7s ease-in-out infinite;
        }

        @keyframes dndc-toast-in {
          0% {
            transform: translate(-50%, 40px) scale(0.9);
            opacity: 0;
          }
          60% {
            transform: translate(-50%, -6px) scale(1.02);
            opacity: 1;
          }
          100% {
            transform: translate(-50%, 0) scale(1);
            opacity: 1;
          }
        }

        .dndc-toast-bounce {
          animation: dndc-toast-in 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }

        @keyframes dndc-cta-rise {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }

        .dndc-cta-rise {
          animation: dndc-cta-rise 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both;
        }

        @keyframes dndc-ripple {
          from {
            transform: scale(0);
            opacity: 0.55;
          }
          to {
            transform: scale(2.6);
            opacity: 0;
          }
        }

        .dndc-ripple {
          position: absolute;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.55);
          pointer-events: none;
          transform: scale(0);
          animation: dndc-ripple 650ms ease-out forwards;
        }

        .dndc-tilt-card {
          transition:
            transform 420ms cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 420ms ease,
            border-color 300ms ease;
        }

        .dndc-tilt-card:hover {
          transform: translateY(-6px) rotate(-0.6deg) scale(1.012);
        }

        .dndc-tilt-card:nth-child(even):hover {
          transform: translateY(-6px) rotate(0.6deg) scale(1.012);
        }

        @keyframes dndc-badge-shimmer {
          0% {
            background-position: -160% 0;
          }
          100% {
            background-position: 160% 0;
          }
        }

        .dndc-badge-shimmer {
          background-image: linear-gradient(
            100deg,
            transparent 30%,
            rgba(255, 255, 255, 0.5) 50%,
            transparent 70%
          );
          background-size: 220% 100%;
          animation: dndc-badge-shimmer 3.2s ease-in-out infinite;
        }

        header {
          transition: height 300ms ease, box-shadow 300ms ease,
            background-color 300ms ease;
        }

        @keyframes dndc-count-pop {
          0% {
            transform: scale(1);
          }
          40% {
            transform: scale(1.14);
          }
          100% {
            transform: scale(1);
          }
        }

        .dndc-count-pop {
          animation: dndc-count-pop 420ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes dndc-float-a {
          from {
            transform: translate(0, 0) scale(1);
          }
          to {
            transform: translate(60px, 40px) scale(1.12);
          }
        }
          .mentor-image {
  animation: mentorFloat 6s ease-in-out infinite;
}

@keyframes mentorFloat {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.025);
  }
}
          .mentor-heading {
  animation: headingReveal 1s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes headingReveal {
  from {
    opacity: 0;
    transform: translateY(25px);
    letter-spacing: 0.02em;
  }

  to {
    opacity: 1;
    transform: translateY(0);
    letter-spacing: -0.025em;
  }
}
  .mentor-glow {
  animation: mentorGlow 4s ease-in-out infinite;
}

@keyframes mentorGlow {
  0%,
  100% {
    transform: translate(-50%, -50%) scale(0.9);
    opacity: 0.15;
  }

  50% {
    transform: translate(-50%, -50%) scale(1.12);
    opacity: 0.28;
  }
}
  .mentor-icon {
  animation: mentorIconPulse 3s ease-in-out infinite;
}

@keyframes mentorIconPulse {
  0%,
  100% {
    box-shadow: 0 0 0 rgba(255, 102, 0, 0);
  }

  50% {
    box-shadow: 0 0 25px rgba(255, 102, 0, 0.18);
  }
}
  .mentor-skill {
  transition:
    transform 300ms ease,
    border-color 300ms ease,
    background 300ms ease,
    color 300ms ease;
}

.mentor-skill:hover {
  box-shadow: 0 6px 20px rgba(255, 102, 0, 0.12);
}

        @keyframes dndc-float-b {
          from {
            transform: translate(0, 0) scale(1.05);
          }
          to {
            transform: translate(-70px, -50px) scale(0.95);
          }
        }

        @keyframes dndc-ping {
          0% {
            transform: scale(0.6);
            opacity: 1;
          }
          80%,
          100% {
            transform: scale(1.6);
            opacity: 0;
          }
        }

        @keyframes dndc-shine {
          0% {
            left: -80%;
          }
          55%,
          100% {
            left: 130%;
          }
        }

        @keyframes dndc-wobble {
          0%,
          100% {
            transform: rotate(4deg) scale(1);
          }
          50% {
            transform: rotate(-2deg) scale(1.06);
          }
        }

        @keyframes dndc-blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.45;
          }
        }

        @keyframes dndc-flame-pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes dndc-faq-open {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }

          .dndc-tilt-card:hover,
          .dndc-tilt-card:nth-child(even):hover {
            transform: none !important;
          }
        }

        details summary::-webkit-details-marker {
          display: none;
        }

        details summary {
          list-style: none;
        }

        details summary::marker {
          display: none;
        }

        details[open] .faq-plus {
          transform: rotate(45deg);
        }

        details[open] .faq-answer {
          animation: dndc-faq-open 0.3s ease;
        }
      `}</style>

      {/* =====================================================
          SCROLL PROGRESS BAR (added)
          ===================================================== */}

      <div
        aria-hidden="true"
        className="fixed left-0 top-0 z-[110] h-[3px] w-full bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#ff6600] via-[#ffa04d] to-[#ff6600] shadow-[0_0_10px_rgba(255,102,0,0.6)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* =====================================================
          ANIMATED BACKGROUND
          ===================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {/* Floating sparkle particles (added, gen-z flair) */}
        {[
          { left: "8%", delay: "0s", size: "3px" },
          { left: "22%", delay: "1.4s", size: "2px" },
          { left: "38%", delay: "0.6s", size: "4px" },
          { left: "55%", delay: "2.1s", size: "2px" },
          { left: "68%", delay: "0.9s", size: "3px" },
          { left: "82%", delay: "1.8s", size: "2px" },
          { left: "92%", delay: "0.3s", size: "3px" },
        ].map((p, i) => (
          <span
            key={i}
            className="dndc-particle absolute bottom-0 rounded-full bg-[#ff9445]"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              boxShadow: "0 0 8px rgba(255,148,69,0.8)",
            }}
          />
        ))}

        <div
          className="absolute inset-0 opacity-100"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse 90% 70% at 50% 30%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 70% at 50% 30%, #000 40%, transparent 100%)",
          }}
        />

        <div
          className="absolute -left-[120px] -top-[180px] h-[520px] w-[520px] rounded-full opacity-50 blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,102,0,0.32), transparent 65%)",
            animation: "dndc-float-a 16s ease-in-out infinite alternate",
          }}
        />

        <div
          className="absolute -right-[160px] top-[30%] h-[460px] w-[460px] rounded-full opacity-50 blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,140,60,0.2), transparent 65%)",
            animation: "dndc-float-b 20s ease-in-out infinite alternate",
          }}
        />

        <div
          className="absolute bottom-[-140px] left-[30%] h-[380px] w-[380px] rounded-full opacity-50 blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, rgba(80,120,255,0.14), transparent 65%)",
            animation:
              "dndc-float-a 24s ease-in-out infinite alternate-reverse",
          }}
        />
      </div>

      {/* =====================================================
          HEADER
          ===================================================== */}

      <header
        className={`fixed left-0 right-0 top-0 z-[90] border-b border-white/[0.08] bg-[#0b0f17]/[0.82] backdrop-blur-[14px] ${
          headerScrolled
            ? "h-[58px] shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
            : "h-[68px]"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between px-5">
          <a
            href="https://dndc.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-[10px] text-[#eef2f8] no-underline transition-transform duration-300 hover:scale-[1.03]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#ff6600] to-[#ff9445] text-white shadow-[0_6px_18px_rgba(255,102,0,0.35)] transition-transform duration-300">
              <i className="fa-solid fa-chart-line text-[1.05rem]" />
            </span>

            <span className="text-[1.3rem] font-extrabold tracking-[0.02em]">
              DNDC
              {/* <span className="text-[#ff6600]">.in</span> */}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            onMouseDown={spawnRipple}
            className="relative inline-flex cursor-pointer items-center justify-center gap-[6px] overflow-hidden rounded-xl border-0 bg-gradient-to-br from-[#ff6600] to-[#ff8a3d] px-4 py-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_8px_24px_rgba(255,102,0,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:from-[#ff7d26] hover:to-[#ff9b57] hover:shadow-[0_12px_30px_rgba(255,102,0,0.4)] active:scale-[0.97] sm:text-[0.72rem]"
          >
            <i className="fa-solid fa-phone-volume" />
            <span>Request Callback</span>
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* ===================================================
            HERO
            =================================================== */}

        <section
          id="hero-section"
          onMouseMove={handleHeroMouseMove}
          className="relative mx-auto grid min-h-[calc(100vh-140px)] max-w-[1160px] grid-cols-1 items-center gap-6 px-5 pb-5 pt-[84px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-8"
        >
          {/* Cursor-follow spotlight (added, desktop hover only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 hidden opacity-70 transition-[background] duration-300 lg:block"
            style={{
              background: `radial-gradient(420px circle at ${heroSpotlight.x}% ${heroSpotlight.y}%, rgba(255,102,0,0.10), transparent 70%)`,
            }}
          />
          <div
            data-reveal
            className="order-2 flex flex-col gap-3 opacity-0 transition-all duration-700 lg:order-1"
            style={{ transform: "translateY(28px)" }}
          >
            <div className="dndc-badge-shimmer relative flex w-fit items-center gap-2 overflow-hidden rounded-full border border-[rgba(255,102,0,0.35)] bg-[rgba(255,102,0,0.12)] px-3.5 py-1.5 text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-[#ff6600]">
              <span className="relative h-2 w-2 shrink-0 rounded-full bg-[#ff6600]">
                <span
                  className="absolute -inset-1 rounded-full border-2 border-[#ff6600]"
                  style={{
                    animation:
                      "dndc-ping 1.6s cubic-bezier(0,0,0.2,1) infinite",
                  }}
                />
              </span>
              Admissions Open — New Batch 2026
            </div>

            <h1 className="text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.15] tracking-[-0.02em]">
              Become a{" "}
              <span className="relative z-0 inline-block">
                <span className="dndc-gradient-text">Data Analyst</span>
                <span className="absolute bottom-1 left-0 -z-10 h-2 w-full rounded bg-[rgba(255,102,0,0.12)]" />
              </span>
              <br />
              in Just{" "}
              <span className="dndc-gradient-text">3 Months</span>
            </h1>

            <p className="max-w-[540px] text-[0.98rem] leading-relaxed text-[#9aa5b8]">
              A fast, practical &amp; affordable program by{" "}
              <strong>DNDC</strong> — built for people who can't spend{" "}
              <s className="text-[#647084]">6–8 months</s> or{" "}
              <s className="text-[#647084]">₹50,000+</s> on a full course.
              Learn only what the industry actually needs.
            </p>

            {/* PRICE CARD */}

            <div
              data-reveal
              className="relative flex max-w-[460px] items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[rgba(255,102,0,0.35)] bg-gradient-to-br from-[rgba(255,102,0,0.14)] to-[rgba(255,102,0,0.04)] px-[22px] py-[14px] opacity-0 transition-all duration-700"
              style={{
                transform: "translateY(28px)",
              }}
            >
              <div
                className="absolute left-[-80%] top-0 h-full w-[60%]"
                style={{
                  background:
                    "linear-gradient(105deg, transparent, rgba(255,255,255,0.08), transparent)",
                  animation: "dndc-shine 3.6s ease-in-out infinite",
                }}
              />

              <div className="relative">
                <span className="block text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-[#9aa5b8]">
                  Full Course Fee
                </span>

                <div className="my-0.5 flex items-baseline gap-3">
                  <span className="text-base font-semibold text-[#647084] line-through">
                    ₹45,000
                  </span>

                  <span className="text-[2rem] font-extrabold text-[#ff6600] [text-shadow:0_0_26px_rgba(255,102,0,0.45)]">
                    ₹15,000
                  </span>
                </div>

                <span className="text-[0.74rem] font-bold text-[#2ee59d]">
                  <i className="fa-solid fa-bolt mr-1" />
                  100% Practical • Job-Focused
                </span>
              </div>

              {/* <span
                className="relative whitespace-nowrap rounded-[10px] bg-[#ff6600] px-3 py-2 text-[0.72rem] font-extrabold text-white shadow-[0_6px_18px_rgba(255,102,0,0.4)]"
                style={{
                  animation: "dndc-wobble 3s ease-in-out infinite",
                }}
              >
                SAVE 66%
              </span> */}
            </div>

            {/* FEATURES */}

            <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[0.86rem] font-medium text-[#9aa5b8]"
                >
                  <i className="fa-solid fa-circle-check mt-1 shrink-0 text-[#ff6600]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* TOOLS */}

            <div className="border-t border-white/[0.08] pt-2.5">
              <span className="mb-2.5 block text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[#647084]">
                Tools You'll Master
              </span>

              <div className="flex flex-wrap gap-1.5">
                {tools.map((tool) => (
                  <span
                    key={tool.name}
                    className="inline-flex cursor-default items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[rgba(22,28,42,0.72)] px-3 py-1 text-[0.78rem] font-bold text-[#eef2f8] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff6600] hover:shadow-[0_8px_20px_rgba(255,102,0,0.18)]"
                  >
                    <i className={`${tool.icon} text-[#ff6600]`} />
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* FORM */}

          <aside
            id="registration-form"
            data-reveal
            className="order-1 relative scroll-mt-[84px] rounded-[20px] border border-white/[0.08] bg-[rgba(22,28,42,0.72)] p-[22px_22px] shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-[16px] opacity-0 transition-all duration-700 hover:border-[rgba(255,102,0,0.35)] lg:order-2"
            style={{ transform: "translateY(28px)" }}
          >
            <div
              className="pointer-events-none absolute inset-[-1px] rounded-[21px] opacity-100"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,102,0,0.5), transparent 40%, transparent 60%, rgba(255,102,0,0.25))",
                padding: "1px",
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            <div className="relative">
              <div className="mb-[12px]">
                <h2 className="text-[1.35rem] font-extrabold">
                  Book Your <span className="text-[#ff6600]">FREE Demo</span>
                </h2>

                <div className="mt-1.5 h-[3px] w-12 rounded-sm bg-[#ff6600] transition-all duration-300 hover:w-[84px]" />

                <p className="mt-1.5 text-[0.78rem] text-[#9aa5b8]">
                  Fill the form — our team will call you within 24 hrs
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                autoComplete="on"
                className="flex flex-col gap-[10px]"
              >
                {/* NAME */}

                <div className="relative">
                  <i className="fa-solid fa-user pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2 text-[0.82rem] text-[#647084]" />

                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-[15px] py-[10px] pl-[42px] text-[0.86rem] font-medium text-[#eef2f8] outline-none transition-all duration-200 placeholder:text-[#647084] focus:border-[#ff6600] focus:shadow-[0_0_0_3px_rgba(255,102,0,0.15)]"
                  />
                </div>

                {/* EMAIL */}

                <div className="relative">
                  <i className="fa-solid fa-envelope pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2 text-[0.82rem] text-[#647084]" />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-[15px] py-[10px] pl-[42px] text-[0.86rem] font-medium text-[#eef2f8] outline-none transition-all duration-200 placeholder:text-[#647084] focus:border-[#ff6600] focus:shadow-[0_0_0_3px_rgba(255,102,0,0.15)]"
                  />
                </div>

                {/* PHONE */}

                <div className="relative">
                  <i className="fa-solid fa-phone pointer-events-none absolute left-[15px] top-1/2 -translate-y-1/2 text-[0.82rem] text-[#647084]" />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    pattern="[0-9+ -]{10,13}"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-[15px] py-[10px] pl-[42px] text-[0.86rem] font-medium text-[#eef2f8] outline-none transition-all duration-200 placeholder:text-[#647084] focus:border-[#ff6600] focus:shadow-[0_0_0_3px_rgba(255,102,0,0.15)]"
                  />
                </div>

                {/* COURSE MODE */}

<div className="relative">
  <i className="fa-solid fa-graduation-cap pointer-events-none absolute left-[15px] top-1/2 z-10 -translate-y-1/2 text-[0.82rem] text-[#647084]" />

  <select
    name="courseMode"
    value={formData.courseMode}
    onChange={handleChange}
    required
    className="w-full cursor-pointer appearance-none rounded-xl border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-[15px] py-[10px] pl-[42px] pr-[40px] text-[0.86rem] font-medium text-[#eef2f8] outline-none transition-all duration-200 focus:border-[#ff6600] focus:shadow-[0_0_0_3px_rgba(255,102,0,0.15)]"
  >
    <option value="" disabled className="bg-[#0b0f17] text-[#647084]">
      Select Course Mode
    </option>

    <option
      value="Offline"
      className="bg-[#0b0f17] text-[#eef2f8]"
    >
      Offline Course
    </option>

    <option
      value="Online"
      className="bg-[#0b0f17] text-[#eef2f8]"
    >
      Online Course
    </option>
  </select>

  <i className="fa-solid fa-chevron-down pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-[0.7rem] text-[#647084]" />
</div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  onMouseDown={!isSubmitting ? spawnRipple : undefined}
                  className={`relative mt-0 inline-flex w-full items-center justify-center gap-1.5 overflow-hidden rounded-xl border-0 py-[12px] text-[0.85rem] font-extrabold uppercase tracking-[0.06em] text-white transition-all duration-200 ${
                    isSubmitting
                      ? "cursor-not-allowed bg-[#3a4356] shadow-none"
                      : "cursor-pointer bg-gradient-to-br from-[#ff6600] to-[#ff8a3d] shadow-[0_8px_24px_rgba(255,102,0,0.28)] hover:-translate-y-0.5 hover:from-[#ff7d26] hover:to-[#ff9b57] hover:shadow-[0_12px_30px_rgba(255,102,0,0.4)] active:scale-[0.97]"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-circle-notch fa-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Register Now — It's Free"
                  )}
                </button>

                <p className="text-center text-[0.7rem] text-[#647084]">
                  <i className="fa-solid fa-lock mr-1 text-[#2ee59d]" />
                  Your details are safe. No spam, ever.
                </p>
              </form>
            </div>
          </aside>
        </section>

        {/* ===================================================
            STATS
            =================================================== */}

        <section
          id="stats-section"
          className="border-y border-white/[0.08] bg-[rgba(15,21,34,0.55)] py-[42px]"
        >
          <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-x-3 gap-y-[26px] px-5 text-center lg:grid-cols-4 lg:gap-[22px]">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                data-reveal
                className={`opacity-0 transition-all duration-700 ${
                  index > 0
                    ? "border-l border-white/[0.08] max-lg:border-l-0"
                    : ""
                }`}
                style={{ transform: "translateY(28px)" }}
              >
                <h3
  data-count-target={stat.target ?? undefined}
  className={`dndc-count-pop inline-block text-[clamp(1.4rem,3vw,2rem)] font-extrabold ${
    stat.accent ? "text-[#ff6600]" : "text-[#eef2f8]"
  }`}
>
  {stat.target === null ? (
    <>
      <span>{stat.prefix}</span>
      <br />
      <span>{stat.suffix}</span>
    </>
  ) : (
    <>
      {stat.prefix}
      {counts[stat.target] ?? 0}
      {stat.suffix}
    </>
  )}
</h3>

                <p className="mt-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-[#647084] max-sm:text-[0.6rem]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================================================
            WHY SECTION
            =================================================== */}

        <section
          id="why-section"
          className="mx-auto max-w-[1160px] px-5 py-[70px] max-sm:px-4 max-sm:py-12"
        >
          <div
            data-reveal
            className="mx-auto mb-11 max-w-[620px] text-center opacity-0 transition-all duration-700 max-sm:mb-[30px]"
            style={{ transform: "translateY(28px)" }}
          >
            <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#647084]">
              Why DNDC Fast-Track?
            </span>

            <h2 className="mt-1.5 text-[clamp(1.5rem,3.4vw,2.2rem)] font-extrabold tracking-[-0.01em]">
              Full Skill.{" "}
              <span className="text-[#ff6600]">
                Half the Time. Third the Price.
              </span>
            </h2>

            <div className="mx-auto mt-3.5 h-[3px] w-12 rounded-sm bg-[#ff6600]" />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {whyCards.map((card) => (
              <article
                key={card.title}
                data-reveal
                className="group rounded-2xl border border-white/[0.08] bg-[rgba(22,28,42,0.72)] p-7 shadow-none opacity-0 transition-all duration-700 hover:-translate-y-1.5 hover:rotate-[-0.6deg] hover:scale-[1.012] hover:border-[rgba(255,102,0,0.35)] hover:shadow-[0_16px_40px_rgba(255,102,0,0.1)]"
                style={{ transform: "translateY(28px)" }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[13px] border border-[rgba(255,102,0,0.35)] bg-[rgba(255,102,0,0.12)] text-[1.15rem] text-[#ff6600] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-[1.08] group-hover:bg-[#ff6600] group-hover:text-white">
                  <i className={card.icon} />
                </div>

                <h3 className="mb-2 text-[1.02rem] font-extrabold">
                  {card.title}
                </h3>

                <p className="text-[0.85rem] text-[#9aa5b8]">
                  {card.strong ? (
                    <>
                      Quality education shouldn't cost ₹50,000+. At{" "}
                      <strong>{card.strong}</strong>, this course is built for
                      students &amp; professionals on a budget.
                    </>
                  ) : (
                    card.description
                  )}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ===================================================
            ROADMAP
            =================================================== */}

        <section
          id="roadmap-section"
          className="border-y border-white/[0.08] bg-[rgba(15,21,34,0.55)] py-[70px] max-sm:py-12"
        >
          <div className="mx-auto max-w-[1160px] px-5">
            <div
              data-reveal
              className="mx-auto mb-11 max-w-[620px] text-center opacity-0 transition-all duration-700 max-sm:mb-[30px]"
              style={{ transform: "translateY(28px)" }}
            >
              <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#647084]">
                Learning Path
              </span>

              <h2 className="mt-1.5 text-[clamp(1.5rem,3.4vw,2.2rem)] font-extrabold">
                Your 3-Month{" "}
                <span className="text-[#ff6600]">Curriculum Roadmap</span>
              </h2>

              <div className="mx-auto mt-3.5 h-[3px] w-12 rounded-sm bg-[#ff6600]" />
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {roadmap.map((item) => (
                <article
                  key={item.number}
                  data-reveal
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141a29] p-[26px_24px] opacity-0 transition-all duration-700 hover:-translate-y-1.5 hover:rotate-[0.6deg] hover:scale-[1.012] hover:border-[rgba(255,102,0,0.35)]"
                  style={{ transform: "translateY(28px)" }}
                >
                  <span className="absolute right-[18px] top-3.5 text-[2.4rem] font-extrabold text-[rgba(255,102,0,0.12)] transition-colors group-hover:text-[rgba(255,102,0,0.3)]">
                    {item.number}
                  </span>

                  <span className="mb-3.5 inline-block rounded-[7px] border border-[rgba(255,102,0,0.35)] bg-[rgba(255,102,0,0.12)] px-[11px] py-[5px] text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-[#ff6600]">
                    {item.month}
                  </span>

                  <h3 className="mb-2 text-base font-extrabold">
                    {item.title}
                  </h3>

                  <p className="text-[0.83rem] text-[#9aa5b8]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex gap-2">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-[7px] border border-white/[0.08] bg-[rgba(10,14,22,0.5)] px-2.5 py-1 text-[0.68rem] font-bold text-[#9aa5b8]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
  <a
    href="/brochure-da.pdf"
    download="DNDC-Data-Analytics-Brochure.pdf"
    className="group inline-flex items-center gap-3 rounded-xl border border-[#ff6600] bg-[rgba(255,102,0,0.10)] px-6 py-3.5 text-[0.82rem] font-extrabold uppercase tracking-[0.06em] text-[#ff6600] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff6600] hover:text-white hover:shadow-[0_12px_30px_rgba(255,102,0,0.3)]"
  >
    <i className="fa-solid fa-download transition-transform duration-300 group-hover:-translate-y-0.5" />
    Download Brochure
  </a>
</div>
        </section>

        {/* ===================================================
    OUR MENTORS
    =================================================== */}

<section
  id="mentors-section"
  className="relative overflow-hidden border-y border-white/[0.08] bg-[#0b0f17] py-[80px] max-sm:py-14"
>
  {/* Ambient background glow */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute left-1/2 top-[-180px] h-[500px] w-[700px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
    style={{
      background:
        "radial-gradient(circle, rgba(255,102,0,0.5), transparent 65%)",
    }}
  />

  <div className="relative z-10 mx-auto max-w-[1160px] px-5">

    {/* SECTION HEADER */}
    <div
      data-reveal
      className="mx-auto mb-14 max-w-[700px] text-center opacity-0 transition-all duration-700 max-sm:mb-10"
      
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,102,0,0.35)] bg-[rgba(255,102,0,0.1)] px-4 py-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.18em] text-[#ff6600]">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#ff6600]"
          style={{
            animation: "dndc-blink 1.6s ease-in-out infinite",
          }}
        />
        Our Mentors
      </span>

      <h2 className="mentor-heading mt-4 text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold leading-[1.1] tracking-[-0.025em]">
        Learn From{" "}
        <span className="text-[#ff6600]">People Who Build.</span>
      </h2>

      <p className="mx-auto mt-4 max-w-[600px] text-[0.92rem] leading-relaxed text-[#9aa5b8]">
        Get practical guidance from experienced mentors who turn complex
        concepts into real-world skills.
      </p>

      <div className="mx-auto mt-5 h-[3px] w-12 rounded-full bg-[#ff6600]" />
    </div>

    {/* MENTOR CARDS */}
    <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">

      {mentors.map((mentor, index) => (
        <article
          key={mentor.name}
          data-reveal
          className="mentor-card group relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[rgba(20,26,41,0.82)] shadow-[0_20px_60px_rgba(0,0,0,0.3)] opacity-0 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-3 hover:scale-[1.015] hover:rotate-[-0.4deg] hover:border-[rgba(255,102,0,0.5)] hover:shadow-[0_30px_80px_rgba(255,102,0,0.16)]"
          style={{
            transitionDelay: `${index * 180}ms`,
          }}
        >

          {/* Animated orange border glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[26px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,102,0,0.35), transparent 35%, transparent 65%, rgba(255,102,0,0.18))",
            }}
          />

          {/* CARD CONTENT */}
          <div className="relative grid min-h-[390px] grid-cols-1 md:grid-cols-[0.9fr_1.1fr]">

            {/* IMAGE SIDE */}
            <div className="relative min-h-[330px] overflow-hidden md:min-h-full">

              {/* Image glow */}
              <div
                
 className="mentor-card group relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[rgba(20,26,41,0.82)] shadow-[0_20px_60px_rgba(0,0,0,0.3)] opacity-0 transition-all duration-700 hover:-translate-y-3 hover:scale-[1.015] hover:border-[rgba(255,102,0,0.5)] hover:shadow-[0_30px_80px_rgba(255,102,0,0.16)]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,102,0,0.8), transparent 65%)",
                }}
              />

              <img
  src={mentor.image}
  alt={mentor.name}
  className="mentor-image absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.08]"
/>

              {/* Dark image gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-transparent to-transparent opacity-80" />

              {/* Orange vertical accent */}
              <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-transparent via-[#ff6600] to-transparent opacity-70" />

              {/* Experience badge */}
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-white/[0.12] bg-[#0b0f17]/85 px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(255,102,0,0.14)] text-[#ff6600]">
                  <i className="fa-solid fa-briefcase" />
                </div>

                <div>
                  <div className="text-[1rem] font-extrabold text-[#eef2f8]">
                    {mentor.experience}
                  </div>

                  <div className="text-[0.62rem] font-bold uppercase tracking-[0.08em] text-[#647084]">
                    Experience
                  </div>
                </div>
              </div>

              {/* Floating mentor icon */}
              <div
                className="mentor-icon absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/[0.12] bg-[#0b0f17]/70 text-[#ff6600] backdrop-blur-xl transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110"
              >
                <i className={`${mentor.icon} text-lg`} />
              </div>
            </div>

            {/* CONTENT SIDE */}
            <div className="flex flex-col justify-center p-7 md:p-8">

              {/* Role */}
              <span className="mb-3 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#ff6600]">
                {mentor.role}
              </span>

              {/* Name */}
              <h3 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-[-0.02em] text-[#eef2f8]">
                {mentor.name}
              </h3>

              {/* Small accent */}
              <div className="mt-3 h-[3px] w-10 rounded-full bg-[#ff6600] transition-all duration-500 group-hover:w-16" />

              {/* Description */}
              <p className="mt-5 text-[0.88rem] leading-[1.75] text-[#9aa5b8]">
                {mentor.description}
              </p>

              {/* Expertise */}
              <div className="mt-6">
                <span className="mb-3 block text-[0.62rem] font-extrabold uppercase tracking-[0.15em] text-[#647084]">
                  Expertise
                </span>

                <div className="flex flex-wrap gap-2">
                  {mentor.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="mentor-skill rounded-full border border-white/[0.08] bg-[rgba(10,14,22,0.65)] px-3 py-1.5 text-[0.68rem] font-bold text-[#c4ccda] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[rgba(255,102,0,0.45)] hover:bg-[rgba(255,102,0,0.1)] hover:text-[#ff6600]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom line */}
              <div className="mt-7 flex items-center gap-2 border-t border-white/[0.07] pt-4">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2ee59d]" />

                <span className="text-[0.66rem] font-bold uppercase tracking-[0.08em] text-[#647084]">
                  Practical • Industry Focused • Hands-On
                </span>
              </div>
            </div>
          </div>

          {/* Hover shine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[120%] top-0 h-full w-[70%] rotate-[15deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-all duration-[900ms] group-hover:left-[140%]"
          />
        </article>
      ))}
    </div>
  </div>
</section>

        {/* ===================================================
            AUDIENCE
            =================================================== */}

        <section
          id="audience-section"
          className="mx-auto max-w-[1160px] px-5 py-[70px] max-sm:px-4 max-sm:py-12"
        >
          <div
            data-reveal
            className="mx-auto mb-11 max-w-[620px] text-center opacity-0 transition-all duration-700 max-sm:mb-[30px]"
            // style={{ transform: "translateY(28px)" }}
          >
            <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#647084]">
              Is This For You?
            </span>

            <h2 className="mt-1.5 text-[clamp(1.5rem,3.4vw,2.2rem)] font-extrabold">
              Built For <span className="text-[#ff6600]">People Like You</span>
            </h2>

            <div className="mx-auto mt-3.5 h-[3px] w-12 rounded-sm bg-[#ff6600]" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => (
              <article
                key={audience.number}
                data-reveal
                className="group rounded-2xl border border-white/[0.08] bg-[rgba(22,28,42,0.72)] p-[22px_20px] opacity-0 transition-all duration-700 hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[rgba(255,102,0,0.35)]"
                style={{ transform: "translateY(28px)" }}
              >
                <span className="mb-3 inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] border border-[rgba(255,102,0,0.35)] bg-[rgba(255,102,0,0.12)] text-[0.76rem] font-extrabold text-[#ff6600] transition-all duration-200 group-hover:rotate-12 group-hover:bg-[#ff6600] group-hover:text-white">
                  {audience.number}
                </span>

                <h3 className="text-[0.92rem] font-extrabold">
                  {audience.title}
                </h3>

                <p className="mt-1.5 text-[0.8rem] text-[#9aa5b8]">
                  {audience.description}
                </p>
              </article>
            ))}
          </div>

          <div
            data-reveal
            className="mt-8 flex flex-wrap items-center justify-between gap-[18px] rounded-2xl border border-[rgba(255,102,0,0.35)] bg-gradient-to-br from-[rgba(255,102,0,0.1)] to-[rgba(255,102,0,0.03)] px-[26px] py-[22px] opacity-0 transition-all duration-700 max-sm:flex-col max-sm:text-center"
            style={{ transform: "translateY(28px)" }}
          >
            <div>
              <h4 className="text-[0.92rem] font-extrabold">
                Not sure if this course fits your background?
              </h4>

              <p className="text-[0.8rem] text-[#9aa5b8]">
                Talk to our advisors — get instant, honest guidance for free.
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToForm}
              onMouseDown={spawnRipple}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-1.5 rounded-xl border-0 bg-gradient-to-br from-[#ff6600] to-[#ff8a3d] px-6 py-3.5 text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_8px_24px_rgba(255,102,0,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,102,0,0.4)] active:scale-[0.97] max-sm:w-full"
            >
              Talk To Us — Free
              <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </section>

        {/* ===================================================
            URGENCY
            =================================================== */}

        <section
          id="urgency-section"
          className="border-y border-white/[0.08] bg-[rgba(15,21,34,0.55)] py-[70px] max-sm:py-12"
        >
          <div className="mx-auto max-w-[1160px] px-5">
            <div
              data-reveal
              className="mx-auto max-w-[860px] rounded-[22px] border border-[rgba(255,102,0,0.35)] bg-[#141a29] p-8 shadow-[0_20px_60px_rgba(255,102,0,0.06)] opacity-0 transition-all duration-700 max-sm:rounded-[18px] max-sm:p-[24px_18px]"
              style={{ transform: "translateY(28px)" }}
            >
              <div className="mb-[26px] text-center">
                <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(255,77,94,0.35)] bg-[rgba(255,77,94,0.1)] px-3.5 py-1.5 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-[#ff4d5e]">
                  <span className="relative h-2 w-2 rounded-full bg-[#ff4d5e]">
                    <span
                      className="absolute -inset-1 rounded-full border-2 border-[#ff4d5e]"
                      style={{
                        animation:
                          "dndc-ping 1.6s cubic-bezier(0,0,0.2,1) infinite",
                      }}
                    />
                  </span>
                  Live Batch Status
                </span>

                <h2 className="text-[clamp(1.3rem,3vw,1.8rem)] font-extrabold">
                  Strict Limit:{" "}
                  <span className="text-[#ff6600]">30 Seats Only</span> Per
                  Batch
                </h2>

                <p className="mx-auto mt-2 max-w-[520px] text-[0.85rem] text-[#9aa5b8]">
                  We keep batches small so every student gets personal
                  attention and doubt-solving. Once 30 seats fill, admissions
                  close.
                </p>
              </div>

              {/* PROGRESS */}

              <div
                ref={progressRef}
                className="mb-6 rounded-[14px] border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-5 py-[18px]"
              >
                <div className="mb-2.5 flex justify-between gap-3 text-[0.7rem] font-extrabold uppercase tracking-[0.08em] text-[#9aa5b8]">
                  <span>Seats Filling Fast</span>

                  <span
                    className="text-[#ff4d5e]"
                    style={{
                      animation: "dndc-blink 1.6s ease-in-out infinite",
                    }}
                  >
                    21 / 30 CLAIMED
                  </span>
                </div>

                <div className="h-3 w-full overflow-hidden rounded-full bg-white/[0.07]">
                  <div
                    className="relative h-full rounded-full bg-gradient-to-r from-[#ff6600] to-[#ffa04d] shadow-[0_0_14px_rgba(255,102,0,0.5)] transition-all duration-[1400ms]"
                    style={{
                      width: progressVisible ? "70%" : "0%",
                    }}
                  >
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.35) 50%, transparent 70%)",
                        animation: "dndc-shine 2.4s linear infinite",
                      }}
                    />
                  </div>
                </div>

                <div className="mt-2.5 flex justify-between gap-3 text-[0.72rem] font-semibold text-[#647084]">
                  <span>Batch starts soon</span>
                  <span className="font-extrabold text-[#eef2f8]">
                    Only 9 seats remaining
                  </span>
                </div>
              </div>

              {/* URGENCY POINTS */}

              <div className="mb-[22px] grid grid-cols-1 gap-3 border-b border-white/[0.08] pb-6 lg:grid-cols-3">
                {urgencyPoints.map((point) => (
                  <div
                    key={point.title}
                    className="flex items-center gap-3 rounded-[13px] border border-white/[0.08] bg-[rgba(10,14,22,0.5)] p-3.5"
                  >
                    <i
                      className={`${point.icon} shrink-0 text-[1.05rem] text-[#ff6600]`}
                    />

                    <div>
                      <h4 className="text-[0.78rem] font-extrabold">
                        {point.title}
                      </h4>

                      <p className="text-[0.7rem] text-[#647084]">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}

              <div className="flex flex-wrap items-center justify-between gap-4 max-sm:flex-col max-sm:text-center">
                <p className="text-[0.82rem] text-[#9aa5b8]">
                  Don't wait for the next batch. Book your free demo now.
                </p>

                <button
                  type="button"
                  onClick={scrollToForm}
                  onMouseDown={spawnRipple}
                  className="group relative overflow-hidden inline-flex items-center justify-center gap-1.5 rounded-xl border-0 bg-gradient-to-br from-[#ff6600] to-[#ff8a3d] px-6 py-3.5 text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_8px_24px_rgba(255,102,0,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,102,0,0.4)] active:scale-[0.97] max-sm:w-full"
                >
                  Lock In Your Seat
                  <i className="fa-solid fa-arrow-right transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================
            FAQ
            =================================================== */}

        <section
          id="faq-section"
          className="mx-auto max-w-[800px] px-5 py-[70px] max-sm:px-4 max-sm:py-12"
        >
          <div
            data-reveal
            className="mx-auto mb-11 max-w-[620px] text-center opacity-0 transition-all duration-700 max-sm:mb-[30px]"
            style={{ transform: "translateY(28px)" }}
          >
            <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-[#647084]">
              Have Questions?
            </span>

            <h2 className="mt-1.5 text-[clamp(1.5rem,3.4vw,2.2rem)] font-extrabold">
              Frequently Asked{" "}
              <span className="text-[#ff6600]">Questions</span>
            </h2>

            <div className="mx-auto mt-3.5 h-[3px] w-12 rounded-sm bg-[#ff6600]" />
          </div>

          <div
            data-reveal
            className="flex flex-col gap-3 opacity-0 transition-all duration-700"
            style={{ transform: "translateY(28px)" }}
          >
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group overflow-hidden rounded-[14px] border border-white/[0.08] bg-[rgba(22,28,42,0.72)] transition-all duration-200 hover:border-[rgba(255,102,0,0.35)]"
              >
                <summary className="flex cursor-pointer select-none items-center justify-between gap-3.5 px-5 py-[17px] text-[0.88rem] font-bold">
                  <span>{faq.question}</span>

                  <span className="faq-plus shrink-0 text-[1.25rem] font-bold leading-none text-[#ff6600] transition-transform duration-300 group-hover:scale-125">
                    +
                  </span>
                </summary>

                <p className="faq-answer px-5 pb-[18px] text-[0.83rem] text-[#9aa5b8]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ===================================================
            FOOTER
            =================================================== */}

        <footer className="border-t border-white/[0.08] py-[26px]">
          <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-2.5 px-5 text-[0.78rem] text-[#647084] max-sm:justify-center max-sm:text-center">
            <p>
              © 2026{" "}
              <a
                href="https://dndc.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#ff6600] no-underline"
              >
                DNDC
              </a>{" "}
              — Data Analytics Fast-Track Program
            </p>

            <p className="tracking-[0.06em]">
              Excel • SQL • Power BI • Python • ETL
            </p>
          </div>
        </footer>
      </main>

      {/* =====================================================
          STICKY CTA
          ===================================================== */}

      <div className="dndc-cta-rise fixed bottom-0 left-0 right-0 z-[90] border-t border-[rgba(255,102,0,0.35)] bg-[rgba(13,18,28,0.92)] shadow-[0_-8px_30px_rgba(0,0,0,0.45)] backdrop-blur-[14px]">
        <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between gap-3.5 px-5">
          <div className="flex items-center gap-3">
            <div
              className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-[rgba(255,102,0,0.35)] bg-[rgba(255,102,0,0.12)] text-[1.05rem] text-[#ff6600]"
              style={{
                animation: "dndc-flame-pulse 1.6s ease-in-out infinite",
              }}
            >
              <i className="fa-solid fa-fire" />
            </div>

            <div>
              <span className="block text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-[#647084]">
                Limited Offer
              </span>

              <p className="text-[0.9rem] font-extrabold leading-[1.3] max-sm:text-[0.8rem]">
                <s className="text-[0.78rem] font-medium text-[#647084]">
                  ₹45,000
                </s>{" "}
                <strong className="text-[#ff6600]">₹15,000</strong>{" "}
                <span className="text-[0.74rem] font-bold text-[#2ee59d]">
                  • Free Demo
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToForm}
            onMouseDown={spawnRipple}
            className="relative overflow-hidden inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl border-0 bg-gradient-to-br from-[#ff6600] to-[#ff8a3d] px-6 py-3 text-[0.8rem] font-extrabold uppercase tracking-[0.06em] text-white shadow-[0_8px_24px_rgba(255,102,0,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,102,0,0.4)] active:scale-[0.97] max-sm:px-4 max-sm:py-[11px] max-sm:text-[0.7rem]"
          >
            Book a Seat
          </button>
        </div>
      </div>

      {/* =====================================================
          DRAWER OVERLAY
          ===================================================== */}

      <div
        className={`fixed inset-0 z-[100] bg-black/[0.65] backdrop-blur-[4px] transition-opacity duration-300 ${
          isDrawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeDrawer}
        aria-hidden={!isDrawerOpen}
      />

      {/* =====================================================
          CALLBACK DRAWER
          ===================================================== */}

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className={`fixed left-0 right-0 top-0 z-[101] max-h-[92vh] overflow-y-auto border-b-2 border-[rgba(255,102,0,0.35)] bg-[#141a29] px-5 pb-[26px] pt-[30px] shadow-[0_20px_60px_rgba(0,0,0,0.6)] transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isDrawerOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <button
          type="button"
          onClick={closeDrawer}
          aria-label="Close"
          className="absolute right-4 top-3.5 flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.06] text-[0.95rem] text-[#9aa5b8] transition-all hover:border-[#ff6600] hover:text-[#eef2f8]"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="mx-auto max-w-[440px]">
          <h3
            id="drawer-title"
            className="text-center text-[1.15rem] font-extrabold"
          >
            Request a Callback
          </h3>

          <p className="my-[6px] mb-[18px] text-center text-[0.78rem] text-[#9aa5b8]">
            Enter your name &amp; pick a time — we'll message you on WhatsApp.
          </p>

          <label
            htmlFor="drawer-name"
            className="mb-2 mt-3.5 block text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-[#647084]"
          >
            Your Full Name
          </label>

          <input
            type="text"
            id="drawer-name"
            placeholder="Enter your name"
            value={drawerName}
            onChange={(event) => setDrawerName(event.target.value)}
            className="w-full rounded-xl border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-[15px] py-3 text-[0.86rem] font-medium text-[#eef2f8] outline-none transition-all placeholder:text-[#647084] focus:border-[#ff6600] focus:shadow-[0_0_0_3px_rgba(255,102,0,0.15)]"
          />

          <span className="mb-2 mt-3.5 block text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-[#647084]">
  Course Mode
</span>

<div className="relative mb-[18px]">
  <i className="fa-solid fa-graduation-cap pointer-events-none absolute left-[15px] top-1/2 z-10 -translate-y-1/2 text-[0.82rem] text-[#647084]" />

  <select
    value={drawerCourseMode}
    onChange={(event) => setDrawerCourseMode(event.target.value)}
    className="w-full cursor-pointer appearance-none rounded-xl border border-white/[0.08] bg-[rgba(10,14,22,0.6)] px-[15px] py-3 pl-[42px] pr-[40px] text-[0.86rem] font-medium text-[#eef2f8] outline-none transition-all focus:border-[#ff6600] focus:shadow-[0_0_0_3px_rgba(255,102,0,0.15)]"
  >
    <option value="" disabled className="bg-[#0b0f17] text-[#647084]">
      Select Course Mode
    </option>

    <option value="Offline" className="bg-[#0b0f17] text-[#eef2f8]">
      Offline Course
    </option>

    <option value="Online" className="bg-[#0b0f17] text-[#eef2f8]">
      Online Course
    </option>
  </select>

  <i className="fa-solid fa-chevron-down pointer-events-none absolute right-[15px] top-1/2 -translate-y-1/2 text-[0.7rem] text-[#647084]" />
</div>

          <button
            type="button"
            disabled={!drawerName.trim() || !drawerCourseMode}
            onClick={sendWhatsAppRequest}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border-0 py-[15px] text-[0.85rem] font-extrabold uppercase tracking-[0.06em] text-white transition-all ${
              drawerName.trim() && drawerCourseMode
                ? "cursor-pointer bg-gradient-to-br from-[#ff6600] to-[#ff8a3d] shadow-[0_8px_24px_rgba(255,102,0,0.28)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(255,102,0,0.4)] active:scale-[0.97]"
                : "cursor-not-allowed bg-[#3a4356] shadow-none"
            }`}
          >
            <i className="fa-brands fa-whatsapp" />
            <span>Send Request on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* =====================================================
          TOAST
          ===================================================== */}

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-[90px] left-1/2 z-[120] flex max-w-[calc(100vw-40px)] -translate-x-1/2 items-center gap-2.5 rounded-[13px] px-[22px] py-[13px] text-[0.84rem] font-bold shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all duration-300 ${
          toast.error
            ? "border border-[rgba(255,77,94,0.45)] bg-[#2b1216] text-[#ffe3e6]"
            : "border border-[rgba(46,229,157,0.45)] bg-[#10281c] text-[#d9ffef]"
        } ${
          toast.visible
            ? `translate-y-0 opacity-100 ${toast.error ? "" : "dndc-toast-bounce"}`
            : "pointer-events-none translate-y-5 opacity-0"
        }`}
      >
        <i
          className={
            toast.error
              ? "fa-solid fa-circle-exclamation text-[#ff4d5e]"
              : "fa-solid fa-circle-check text-[#2ee59d]"
          }
        />

        <span>{toast.message}</span>
      </div>
    </div>
  );
}
