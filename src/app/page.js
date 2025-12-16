"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Tronicals", href: "#tronicals" },
];

const eventsCatalog = [
  {
    title: "Enigma",
    date: "Saturday, 29th March 2025",
    image: "/images/events_24/Enigma.png",
    description:
      "Race through a cascade of circuit riddles, logic traps, and rapid prototyping sprints that test both your fundamentals and improvisation skills.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Dhruva",
    date: "Sunday, 30th March 2025",
    image: "/images/events_24/Dhruva.png",
    description:
      "A flagship hardware hunt where you reverse-engineer clues hidden inside everyday electronics to uncover the final payload.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Code Currents",
    date: "Wednesday, 26th March 2025",
    image: "/images/events_24/Codecurrents.png",
    description:
      "A code arena dedicated to firmware, control logic, and automation stacks—ship the cleanest stack under an unforgiving clock.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Colloquium",
    date: "Saturday, 29th March 2025",
    image: "/images/events_24/Colloquium.png",
    description:
      "Pitch research-backed ideas to a panel of faculty, alumni, and industry partners who are ready to fund the boldest experiments.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Capture Currents",
    date: "Wednesday, 26th March 2025",
    image: "/images/events_24/Capturecurrents.png",
    description:
      "Storytell the festival through a curated photo series that blends technical grit with the human energy of Currents.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Ohm Raider",
    date: "Friday, 28th March 2025",
    image: "/images/events_24/ohm.png",
    description:
      "A scavenger-meets-speedrun challenge across campus labs where every clue is hidden inside an electrical anomaly.",
    registerLink: "https://currents.nitt.edu/register",
  },
];

const workshopCatalog = [
  {
    title: "Synthetic Calligraphy with Deep Learning",
    date: "Saturday, 29th March 2025",
    image: "/images/workshops_24/ml.jpeg",
    description:
      "Deploy GAN pipelines that can learn handwriting styles and render custom glyphs right on your tablet.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Blockvest: Powering Investment Platform with Blockchain Technology",
    date: "Saturday, 29th March 2025",
    image: "/images/workshops_24/software.jpeg",
    description:
      "Dissect a production-grade blockchain stack and implement governance rules for a mock fintech rollout.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Mapping Spaces Digitally with ESP8266 and IOT",
    date: "Sunday, 30th March 2025",
    image: "/images/workshops_24/hardware.jpeg",
    description:
      "Learn to triangulate spaces with ESP8266 beacons, mesh networks, and a realtime dashboard built during the session.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Physical Design Implementation of SPI using Qflow Tool",
    date: "29th & 30th March 2025",
    image: "/images/workshops_24/mevan.jpeg",
    description:
      "A silicon-flow intensive where you tape out a compact SPI block using open-source Qflow tooling.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Understanding the Core of Development",
    date: "Sunday, 30th March 2025",
    image: "/images/workshops_24/linuxgit.jpeg",
    description:
      "Lean into version control, deployment hygiene, and collaborative coding rituals that keep large teams in sync.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "PID Controllers using Simulink",
    date: "Saturday, 29th March 2025",
    image: "/images/workshops_24/pid.jpeg",
    description:
      "Tune closed-loop mechanical systems inside Simulink and push the models to physical rigs before the session ends.",
    registerLink: "https://currents.nitt.edu/register",
  },
  {
    title: "Remarkskill: Artificial intelligence with ML and Data Science",
    date: "29th & 30th March 2025",
    image: "/images/workshops_24/remarkskill.jpeg",
    description:
      "Build an end-to-end inference workflow that spans data preprocessing, model orchestration, and lightweight deployment.",
    registerLink: "https://currents.nitt.edu/register",
  },
];

const tronicalsIssues = [
  {
    volume: "Volume 10",
    issue: "Issue 1",
    image: "/images/tronicals/issue_1.png",
    pdf: "/tronicals/2024/issue1.pdf",
  },
  {
    volume: "Volume 10",
    issue: "Issue 2",
    image: "/images/tronicals/issue_2.png",
    pdf: "/tronicals/2024/issue2.pdf",
  },
  {
    volume: "Volume 11",
    issue: "Issue 1",
    image: "/images/tronicals/issue_1_2025.png",
    pdf: "/tronicals/2025/issue1.pdf",
  },
];

const circuitLines = [
  { top: "8%", left: "5%", width: "120px", delay: "0s", duration: "16s" },
  { top: "20%", left: "30%", width: "80px", delay: "3s", duration: "18s" },
  { top: "65%", left: "15%", width: "150px", delay: "6s", duration: "17s" },
  { top: "40%", left: "55%", width: "110px", delay: "1s", duration: "15s" },
  { top: "75%", left: "70%", width: "90px", delay: "4s", duration: "19s" },
  { top: "30%", left: "82%", width: "130px", delay: "7s", duration: "16s" },
];

const circuitNodes = [
  { top: "12%", left: "18%", delay: "0s" },
  { top: "35%", left: "8%", delay: "2s" },
  { top: "58%", left: "28%", delay: "4s" },
  { top: "25%", left: "48%", delay: "1s" },
  { top: "70%", left: "52%", delay: "3s" },
  { top: "18%", left: "72%", delay: "5s" },
  { top: "60%", left: "82%", delay: "6s" },
  { top: "80%", left: "38%", delay: "7s" },
];

const missionStatements = [
  {
    title: "Our Vision",
    description:
      "To foster innovation in electrical and electronics engineering through collaborative learning, research, and industry interaction.",
  },
  {
    title: "Our Mission",
    description:
      "To create a platform for students to showcase their technical prowess, learn from experts, and build lasting connections in the field of electronics.",
  },
];

const defaultLinkedIn = "https://linkedin.com/company/currents-nitt";

const teamSections = [
  {
    title: "General Secretary",
    members: [
      {
        name: "SANDEEP SRINIVASAN",
        image: "/images/Currents_Team25/OB/Sandeep_Srinivasan.jpeg",
        email: "sand456a59@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Vikas Sagi",
        image: "/images/Currents_Team25/OB/Vikas.png",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Joint Secretary",
    members: [
      {
        name: "Vidula A R",
        image: "/images/Currents_Team25/OB/Vidula_AR.jpg",
        email: "vidula.ravikumar@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Priyadarsan S T",
        image: "/images/Currents_Team25/OB/priyadarsan_kanchanamala.JPG",
        email: "priyanelec@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Guest Lectures",
    members: [
      {
        name: "Rutuja Mukund Bidwai",
        image: "/images/Currents_Team25/GL/Rutuja.jpeg",
        email: "rutujabidwai13@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Hariprasad Sivakumar",
        image: "/images/Currents_Team25/GL/Hari_Prasad.jpeg",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Publicity",
    members: [
      {
        name: "S Aravindh Krishna",
        image: "/images/Currents_Team25/Publicity/S_Aravindh_Krishna.jpg",
        email: "aravindhsezhiyan@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Akash",
        image: "/images/Currents_Team25/Publicity/Akash_M.jpeg",
        email: "akash.14.9.3.8@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Social Responsibility",
    members: [
      {
        name: "Visalakshi M",
        image: "/images/Currents_Team25/SR/Visalakshi_M.jpg",
        email: "visa2014uma@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Nivedita Dhar",
        image: "/images/Currents_Team25/SR/Nivedita_Dhar.JPG",
        email: "niveditadhar2003@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Ambience",
    members: [
      {
        name: "Priya Darshni S",
        image: "/images/Currents_Team25/Ambience/Priya_Darshni.jpeg",
        email: "sbpriyadarshni18@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Akshaya Pandian",
        image: "/images/Currents_Team25/Ambience/Akshaya_Pandian.jpg",
        email: "akshayapandian2330@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Workshops",
    members: [
      {
        name: "Srinithi N",
        image: "/images/Currents_Team25/Workshops/Srinithi_N.jpg",
        email: "srinithi.nitt@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Yash Chavan",
        image: "/images/Currents_Team25/Workshops/Yash_Chavan.jpg",
        email: "chavanyash31104@gmail.com",

        linkedin: defaultLinkedIn,
      },
      {
        name: "Abhinay Sai",
        image: "/images/Currents_Team25/Workshops/Abhinay_sai.jpg",
        email: "abhinaysai16@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Organising Committee",
    members: [
      {
        name: "HARESH KUMAR G S",
        image: "/images/Currents_Team25/OC/Haresh_Kumar_G_S.png",
        email: "107122038@nitt.edu",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Mahalakshmi Karikalan",
        image: "/images/Currents_Team25/OC/Mahalakshmi_K.jpeg",
        email: "mahalk1403@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Aniruddhan V",
        image: "/images/Currents_Team25/OC/Aniruddhan_V.png",
        email: "aniruddhan.vijay@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Quality Assurance",
    members: [
      {
        name: "Yeswanth Naidu",
        image: "/images/Currents_Team25/QA/Y_Yeswanth_Naidu.jpg",
        email: "yeswanth17842@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Content",
    members: [
      {
        name: "Kartik Aashish",
        image: "/images/Currents_Team25/Content/Kartik_Aashish.png",
        email: "kartikaashish5555@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Yashvi Chauhan",
        image: "/images/Currents_Team25/Content/Yashvi_Chauhan.jpg",
        email: "yashvichauhan1729@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Public Relations & Hospitality",
    members: [
      {
        name: "SRIKUMARAN SS",
        image: "/images/Currents_Team25/PR/Srikumaran_SS.png",
        email: "srikumaran5557@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Mohammed Sajid",
        image: "/images/Currents_Team25/PR/mohammed_sajid.jpeg",
        email: "Mohammedsajid839@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Design",
    members: [
      {
        name: "Diksha Gulati",
        image: "/images/Currents_Team25/Design/Diksha_Gulati_Design.jpg",
        email: "dgulati0639@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Priyanka Kutiyare",
        image: "/images/Currents_Team25/Design/priyanka_kutiyare.jpg",
        email: "priyankakutiyare22@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Events",
    members: [
      {
        name: "Jay Satvara",
        image: "/images/Currents_Team25/Events/Jay_Satvara.jpg",
        email: "jaysatvara@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Patel Dishant",
        image: "/images/Currents_Team25/Events/Dishant_Patel.jpeg",
        email: "dishantp063@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Webops",
    members: [
      {
        name: "Piyush Singh",
        image: "/images/Currents_Team25/Webops/Piyush_Singh.jpg",
        email: "piyush0411singh@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Viswa R K",
        image: "/images/Currents_Team25/Webops/Viswa_RK.jpg",
        email: "rkviswakrishnan@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Harish",
        image: "/images/Currents_Team25/Webops/Harish_GS.jpg",
        email: "harishgs145@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Marketing",
    members: [
      {
        name: "Mukilvarshan S",
        image: "/images/Currents_Team25/Marketing/Mukilvarshan_S.jpg",
        email: "mukilvarsh@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Prassanth Iyappan",
        image: "/images/Currents_Team25/Marketing/Prassant.png",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Excomm",
    members: [
      {
        name: "Jayashree C",
        image: "/images/Currents_Team25/Excomms/Jayashree_Chandrapragash.JPG",
        email: "jayashree267geo@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Aditya Janga",
        image: "/images/Currents_Team25/Excomms/Aditya.jpg",
        email: "adityajanga2004@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Harini S",
        image: "/images/Currents_Team25/Excomms/Harini_Soundarapandian.jpg",
        email: "12104harini2122@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Joint Executive Member",
    members: [
      {
        name: "Pramod Teja Madduri",
        image: "/images/Currents_Team25/OB/PRAMOD_TEJA_MADDURI.jpg",
        email: "mpramodteja0509@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Madhumitha",
        image: "/images/Currents_Team25/OB/Madhumitha.jpg",
        email: "madhumithadhamodaran100@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Sumiran",
        image: "/images/Currents_Team25/OB/sumiran.jpg",
        email: "sumiranrathore07@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "R Premesh Muthukumar",
        image: "/images/Currents_Team25/OB/Premesh.jpg",
        email: "premeshtheultimate@gmail.com",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "General Executive Member",
    members: [
      {
        name: "Rithik Anand",
        image: "/images/Currents_Team25/OB/Rithik_Anand.png",
        email: "rikistar005@gmail.com",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Vishnupriya",
        image: "/images/Currents_Team25/OB/Vishnupriya.png",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "Post Graduate Secretary",
    members: [
      {
        name: "Himanshu Makhwana",
        image: "/images/Currents_Team25/OB/Himanshu.png",
        linkedin: defaultLinkedIn,
      },
      {
        name: "Mustafa Husain",
        image: "/images/Currents_Team25/OB/Mustafa.png",
        linkedin: defaultLinkedIn,
      },
    ],
  },
  {
    title: "PhD Secretary",
    members: [
      {
        name: "Venkatesh M",
        image: "/images/Currents_Team25/OB/Venkatesh.png",
        linkedin: defaultLinkedIn,
      },
    ],
  },
];

const teamMembers = teamSections.flatMap((section) =>
  section.members.map((member) => ({
    ...member,
    section: section.title,
  }))
);

const sectionBaseClasses =
  "section-panel min-w-full snap-start px-6 pb-16 pt-28 sm:pt-24 md:px-16 md:py-16 lg:px-24 flex h-[100svh]";

const CAROUSEL_DURATION = 7000;
const CARD_TRANSITION_MS = 550;

function CircuitField() {
  return (
    <div className="circuit-field" aria-hidden>
      {circuitLines.map((line, index) => (
        <span
          key={`line-${index}`}
          className="circuit-line"
          style={{
            top: line.top,
            left: line.left,
            width: line.width,
            animationDelay: line.delay,
            animationDuration: line.duration,
          }}
        />
      ))}
      {circuitNodes.map((node, index) => (
        <span
          key={`node-${index}`}
          className="circuit-node"
          style={{
            top: node.top,
            left: node.left,
            animationDelay: node.delay,
          }}
        />
      ))}
    </div>
  );
}

function LogoBadge({ className = "" }) {
  return (
    <div
      className={`logo-badge pointer-events-auto select-none ${className}`}
      aria-label="Currents logo"
    >
      <Image
        src="/currents_logo_transparent.webp"
        alt="Currents logo"
        width={44}
        height={44}
        className="logo-image"
        sizes="44px"
        priority
        draggable={false}
      />
    </div>
  );
}

function MailIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="m5 7 7 6 7-6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function LinkedInIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 17V10M8 7.5h.01M12 17v-4.2A1.8 1.8 0 0 1 15.6 12v5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowLeftIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      <path
        d="M15 5 8 12l7 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
      <path
        d="m9 5 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CarouselControls({ onPrev, onNext, className = "" }) {
  return (
    <div className={`carousel-controls ${className}`}>
      <button type="button" onClick={onPrev} aria-label="Show previous program">
        <ArrowLeftIcon className="h-5 w-5" />
        <span className="sr-only">Previous</span>
      </button>
      <button type="button" onClick={onNext} aria-label="Show next program">
        <ArrowRightIcon className="h-5 w-5" />
        <span className="sr-only">Next</span>
      </button>
    </div>
  );
}

export default function Home() {
  const mainRef = useRef(null);
  const navScrollRef = useRef(null);
  const highlightRef = useRef(null);
  const navItemRefs = useRef([]);
  const programToggleContainerRef = useRef(null);
  const programToggleHighlightRef = useRef(null);
  const programToggleRefs = useRef([]);
  const swipeStartX = useRef(null);
  const carouselFrameRef = useRef(null);
  const cycleStartRef = useRef(0);
  const exitTimeoutRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeProgramTab, setActiveProgramTab] = useState("events");
  const [activeEventIndex, setActiveEventIndex] = useState(0);
  const [carouselProgress, setCarouselProgress] = useState(0);
  const [cardDirection, setCardDirection] = useState(0);
  const [exitingCard, setExitingCard] = useState(null);

  const activeCatalog = activeProgramTab === "events" ? eventsCatalog : workshopCatalog;
  const catalogLength = activeCatalog.length;
  const activeCard = catalogLength ? activeCatalog[activeEventIndex % catalogLength] : null;
  const accentLabelClass = activeProgramTab === "events" ? "text-cyan-300" : "text-amber-200";
  const accentButtonClass =
    activeProgramTab === "events"
      ? "bg-cyan-300 text-black hover:bg-cyan-200"
      : "bg-amber-200 text-black hover:bg-amber-100";
  const descriptorLabel = activeProgramTab === "events" ? "Flagship Event" : "Workshop Experience";
  const progressGradientClass =
    activeProgramTab === "events"
      ? "from-cyan-300 via-cyan-400 to-cyan-500"
      : "from-amber-200 via-amber-300 to-amber-500";
  const focusRingClass =
    activeProgramTab === "events" ? "focus-visible:ring-cyan-300" : "focus-visible:ring-amber-300";
  const displayProgress = catalogLength <= 1 ? 1 : Math.min(carouselProgress, 1);
  const cardAnimationClass =
    cardDirection === 0 ? "" : cardDirection > 0 ? "card-animate-next" : "card-animate-prev";
  const exitAnimationClass =
    exitingCard?.direction === "reverse-next"
      ? "card-animate-next-reverse"
      : exitingCard?.direction === "reverse-prev"
        ? "card-animate-prev-reverse"
        : "";

  const getDirectionMeta = useCallback(
    (currentIndex, nextIndex) => {
      const lastIndex = catalogLength - 1;
      if (nextIndex > currentIndex) {
        if (currentIndex === lastIndex && nextIndex === 0) {
          return { enter: "prev", exit: "reverse-next" };
        }
        return { enter: "next", exit: "reverse-prev" };
      }
      if (nextIndex < currentIndex) {
        if (currentIndex === 0 && nextIndex === lastIndex) {
          return { enter: "next", exit: "reverse-prev" };
        }
        return { enter: "prev", exit: "reverse-next" };
      }
      return { enter: "next", exit: "reverse-prev" };
    },
    [catalogLength]
  );

  const handleProgramTabChange = (key) => {
    const nextLength = key === "events" ? eventsCatalog.length : workshopCatalog.length;
    setActiveProgramTab(key);
    setActiveEventIndex(0);
    setCarouselProgress(nextLength <= 1 ? 1 : 0);
    setCardDirection(1);
    setExitingCard(null);
  };

  const stepBy = (direction) => {
    if (catalogLength <= 1) return;
    setActiveEventIndex((prev) => {
      const next = (prev + direction + catalogLength) % catalogLength;
      const meta = getDirectionMeta(prev, next);
      setCardDirection(meta.enter === "next" ? 1 : -1);
      setExitingCard({
        key: `${activeProgramTab}-${activeCatalog[prev]?.title}-${prev}`,
        data: activeCatalog[prev],
        direction: meta.exit === "reverse-next" ? "reverse-next" : "reverse-prev",
      });
      if (exitTimeoutRef.current) {
        clearTimeout(exitTimeoutRef.current);
      }
      exitTimeoutRef.current = window.setTimeout(() => {
        setExitingCard(null);
        exitTimeoutRef.current = null;
      }, CARD_TRANSITION_MS);
      return next;
    });
    setCarouselProgress(0);
  };

  const handlePointerDown = (event) => {
    swipeStartX.current = event.clientX;
  };

  const handlePointerUp = (event) => {
    if (swipeStartX.current === null) return;
    const deltaX = event.clientX - swipeStartX.current;
    if (Math.abs(deltaX) > 40) {
      stepBy(deltaX < 0 ? 1 : -1);
    }
    swipeStartX.current = null;
  };

  const handlePointerLeave = () => {
    swipeStartX.current = null;
  };

  const handleCardKeyDown = (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    }
  };

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const handleScroll = () => {
      const sectionWidth = main.clientWidth || 1;
      const progress = main.scrollLeft / sectionWidth;
      const nextIndex = Math.min(
        navItems.length - 1,
        Math.max(0, Math.round(progress))
      );
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    main.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => main.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const highlight = highlightRef.current;
    const currentItem = navItemRefs.current[activeIndex];
    const container = navScrollRef.current;
    if (!highlight || !currentItem || !container) return;

    const updatePosition = () => {
      const offset = currentItem.offsetLeft - container.scrollLeft;
      highlight.style.width = `${currentItem.offsetWidth}px`;
      highlight.style.transform = `translateX(${offset}px)`;
      highlight.style.opacity = "1";
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    container.addEventListener("scroll", updatePosition, { passive: true });
    return () => {
      window.removeEventListener("resize", updatePosition);
      container.removeEventListener("scroll", updatePosition);
    };
  }, [activeIndex]);

  useEffect(() => {
    const container = navScrollRef.current;
    const currentItem = navItemRefs.current[activeIndex];
    if (!container || !currentItem) return;
    const containerRect = container.getBoundingClientRect();
    const itemRect = currentItem.getBoundingClientRect();

    if (itemRect.left < containerRect.left || itemRect.right > containerRect.right) {
      currentItem.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  useEffect(() => {
    const updateToggleHighlight = () => {
      const highlight = programToggleHighlightRef.current;
      const container = programToggleContainerRef.current;
      const currentIndex = activeProgramTab === "events" ? 0 : 1;
      const target = programToggleRefs.current[currentIndex];
      if (!highlight || !container || !target) return;
      const offset = target.offsetLeft - container.scrollLeft;
      highlight.style.width = `${target.offsetWidth}px`;
      highlight.style.transform = `translateX(${offset}px)`;
      highlight.style.opacity = "1";
      highlight.style.background =
        activeProgramTab === "events"
          ? "linear-gradient(90deg, rgba(34,211,238,0.95), rgba(6,182,212,0.85))"
          : "linear-gradient(90deg, rgba(251,191,36,0.95), rgba(245,158,11,0.85))";
    };

    updateToggleHighlight();
    window.addEventListener("resize", updateToggleHighlight);
    return () => window.removeEventListener("resize", updateToggleHighlight);
  }, [activeProgramTab]);

  useEffect(() => {
    if (catalogLength <= 1) {
      return () => {};
    }

    cycleStartRef.current = performance.now();

    const tick = (timestamp) => {
      const elapsed = timestamp - cycleStartRef.current;
      const progress = Math.min(elapsed / CAROUSEL_DURATION, 1);
      setCarouselProgress(progress);
      if (progress >= 1) {
        cycleStartRef.current = timestamp;
        setActiveEventIndex((prev) => {
          const next = (prev + 1) % catalogLength;
          const meta = getDirectionMeta(prev, next);
          setCardDirection(meta.enter === "next" ? 1 : -1);
          setExitingCard({
            key: `${activeProgramTab}-${activeCatalog[prev]?.title}-${prev}`,
            data: activeCatalog[prev],
            direction: meta.exit,
          });
          if (exitTimeoutRef.current) {
            clearTimeout(exitTimeoutRef.current);
          }
          exitTimeoutRef.current = window.setTimeout(() => {
            setExitingCard(null);
            exitTimeoutRef.current = null;
          }, CARD_TRANSITION_MS);
          return next;
        });
        return;
      }
      carouselFrameRef.current = requestAnimationFrame(tick);
    };

    carouselFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (carouselFrameRef.current) {
        cancelAnimationFrame(carouselFrameRef.current);
      }
      if (exitTimeoutRef.current) {
        clearTimeout(exitTimeoutRef.current);
        exitTimeoutRef.current = null;
      }
    };
  }, [activeProgramTab, activeEventIndex, catalogLength, activeCatalog, getDirectionMeta]);

  const handleNavClick = (event, index) => {
    event.preventDefault();
    const section = mainRef.current?.querySelector(navItems[index].href);
    section?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setActiveIndex(index);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040611] text-white">
      <CircuitField />
      <main
        ref={mainRef}
        className="relative flex min-h-screen snap-x snap-mandatory overflow-x-auto scroll-smooth hide-scrollbar"
      >
        <section id="home" className={`${sectionBaseClasses} home-panel`}>
          <div className="section-scroll h-full w-full pr-2">
            <div className="flex min-h-full flex-col justify-between gap-8 pb-16 lg:flex-row lg:items-end lg:justify-end lg:pb-24">
            <div className="flex-1 space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Symposium Series
              </p>
              <div className="space-y-4">
                <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                  Currents &#39;26
                </h1>
                <p className="text-xl text-slate-200 md:text-2xl">
                  Empowering innovation through electronic mastery
                </p>
              </div>
              <p className="max-w-2xl text-base text-slate-300 md:text-lg">
                Join the flagship electronics conclave designed for builders, tinkerers,
                and bold thinkers. Navigate immersive labs, rapid-fire showcases, and
                curated mentor sessions engineered to accelerate your next breakthrough.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <a
                href="#about"
                className="flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white hover:bg-white/10"
              >
                About Us
              </a>
              <a
                href="#events"
                className="flex items-center justify-center rounded-full bg-cyan-400/90 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-cyan-300"
              >
                Browse Events
              </a>
            </div>
          </div>
          </div>
        </section>

        <section id="about" className={sectionBaseClasses}>
          <div className="section-scroll section-scroll-edge h-full w-full pr-2">
            <div className="flex h-full flex-col gap-10">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                  About Currents
                </p>
                <h2 className="text-4xl font-semibold text-white md:text-5xl">
                  The Annual Technical Symposium of the EEE Department.
                </h2>
                <p className="text-base text-slate-300 md:text-lg">
                  We preserve the original About page narrative by pulling its real content
                  into this scrollytelling canvas. Currents &#39;26 celebrates collaborative
                  learning, research bridges with industry, and the people-first culture
                  that keeps every circuit of the fest humming.
                </p>
                <p className="text-sm text-slate-400">
                  From accommodation to ambience, each vertical is run by a crew whose work
                  is transparent here—names, faces, and contact trails intact.
                </p>
              </div>
              <div className="flex flex-1 flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-300">
                  Vision & Mission
                </h3>
                <div className="grid gap-4">
                  {missionStatements.map((item) => (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200"
                    >
                      <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-6 backdrop-blur">
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.4em] text-slate-400 pb-8">
                    Team Currents
                  </p>
                </div>
              </div>
              <div className="team-grid">
                {teamMembers.map((member) => (
                  <article key={`${member.section}-${member.name}`} className="team-card">
                    <div className="team-member-photo-wrap">
                      <Image
                        src={member.image}
                        alt={member.name}
                        width={220}
                        height={220}
                        className="team-member-photo"
                        sizes="220px"
                      />
                    </div>
                    <div className="team-member-meta">
                      <p className="team-member-name">{member.name}</p>
                      <p className="team-member-role">{member.section}</p>
                    </div>
                    <div className="team-member-links">
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="team-icon-link"
                          aria-label={`Email ${member.name}`}
                        >
                          <MailIcon className="team-icon" />
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="team-icon-link"
                          aria-label={`LinkedIn profile for ${member.name}`}
                        >
                          <LinkedInIcon className="team-icon" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
          </div>
        </section>

        <section id="events" className={sectionBaseClasses}>
          <div className="section-scroll section-scroll-edge h-full w-full pr-2">
            <div className="flex h-full flex-col gap-10">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Events &amp; Workshops
              </p>
              <h2 className="text-4xl font-semibold text-white md:text-5xl">
                The definitive March 2025 line-up.
              </h2>
              <p className="text-sm text-slate-400 md:text-base md:max-w-2xl">
                Explore the flagship competitions, design challenges, and deep-dive workshops
                that anchor Currents &#39;26. Every listing mirrors the official Events page, so
                you can plan your weekend without hopping to another tab.
              </p>
            </div>

            <div className="space-y-8">
              <div
                ref={programToggleContainerRef}
                className="relative mx-auto flex max-w-xl items-center gap-2 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[0.85rem] font-semibold uppercase tracking-[0.15em] text-slate-200 shadow-[0_15px_50px_rgba(5,6,17,0.45)] backdrop-blur"
                role="tablist"
                aria-label="Events and workshops selector"
              >
                <span
                  ref={programToggleHighlightRef}
                  className="absolute inset-y-1 left-1 z-0 rounded-full opacity-0 transition-all duration-300 ease-out"
                  aria-hidden
                />
                {[
                  { key: "events", label: `Events (${eventsCatalog.length})` },
                  { key: "workshops", label: `Workshops (${workshopCatalog.length})` },
                ].map((item, index) => (
                  <button
                    key={item.key}
                    ref={(el) => (programToggleRefs.current[index] = el)}
                    type="button"
                    role="tab"
                    aria-selected={activeProgramTab === item.key}
                    className={`relative z-10 flex-1 rounded-full px-4 py-2 text-[0.85rem] uppercase tracking-[0.05em] transition-colors ${
                      activeProgramTab === item.key
                        ? "text-[#040611]"
                        : "text-slate-400"
                    }`}
                    onClick={() => handleProgramTabChange(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <CarouselControls
                className="carousel-controls--floating md:hidden justify-center"
                onPrev={() => stepBy(-1)}
                onNext={() => stepBy(1)}
              />

              <div className="relative mx-auto w-full max-w-4xl">
                <div className="card-orbit-ring card-orbit-ring--top" aria-hidden />
                <div className="card-orbit-ring card-orbit-ring--bottom" aria-hidden />
                {exitingCard?.data && (
                  <article
                    key={`exit-${exitingCard.key}`}
                    className={`card-overlay absolute inset-0 z-10 rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-200 shadow-[0_15px_60px_rgba(5,6,17,0.45)] backdrop-blur ${exitAnimationClass}`}
                    aria-hidden
                  >
                    <div className="mb-4 h-1 rounded-full bg-white/10">
                      <span className={`block h-full rounded-full bg-gradient-to-r ${progressGradientClass}`} style={{ width: "100%" }} />
                    </div>
                    <div className="flex flex-col gap-6 lg:flex-row">
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 lg:max-w-sm">
                        <Image
                          src={exitingCard.data.image}
                          alt={`${exitingCard.data.title} poster`}
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col gap-4">
                        <div className="space-y-2">
                          <p className={`text-xs uppercase tracking-[0.4em] ${accentLabelClass}`}>
                            {descriptorLabel}
                          </p>
                          <h4 className="text-3xl font-semibold text-white">{exitingCard.data.title}</h4>
                          <p className="text-sm text-slate-300">{exitingCard.data.date}</p>
                        </div>
                        <p className="text-base leading-relaxed text-slate-200">
                          {exitingCard.data.description}
                        </p>
                      </div>
                    </div>
                  </article>
                )}
                {activeCard ? (
                  <article
                    key={`${activeProgramTab}-${activeCard.title}`}
                    className={`relative z-20 rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-200 shadow-[0_15px_60px_rgba(5,6,17,0.55)] backdrop-blur focus:outline-none focus-visible:ring-2 ${focusRingClass} ${cardAnimationClass}`}
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handlePointerLeave}
                    onKeyDown={handleCardKeyDown}
                    role="region"
                    aria-label={`${activeProgramTab === "events" ? "Event" : "Workshop"} highlight`}
                    tabIndex={0}
                  >
                    <span className="sr-only" aria-live="polite">
                      {`${activeCard.title} scheduled for ${activeCard.date}`}
                    </span>
                    <div className="mb-4 h-1 rounded-full bg-white/10" aria-hidden>
                      <span
                        className={`block h-full rounded-full bg-gradient-to-r ${progressGradientClass}`}
                        style={{ width: `${displayProgress * 100}%` }}
                      />
                    </div>
                    <div className="flex flex-col gap-6 lg:flex-row">
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 lg:max-w-sm">
                        <Image
                          src={activeCard.image}
                          alt={`${activeCard.title} poster`}
                          fill
                          className="object-cover"
                          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col gap-4">
                        <div className="space-y-2">
                          <p className={`text-xs uppercase tracking-[0.4em] ${accentLabelClass}`}>
                            {descriptorLabel}
                          </p>
                          <h4 className="text-3xl font-semibold text-white">{activeCard.title}</h4>
                          <p className="text-sm text-slate-300">{activeCard.date}</p>
                        </div>
                        <p className="text-base leading-relaxed text-slate-200">
                          {activeCard.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4">
                          <a
                            href={activeCard.registerLink}
                            target="_blank"
                            rel="noreferrer noopener"
                            className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] transition ${accentButtonClass}`}
                          >
                            Register
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ) : (
                  <div className="rounded-3xl border border-dashed border-white/20 bg-white/0 p-6 text-center text-slate-400">
                    More program details will be published shortly.
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.4em] text-slate-500">
                  <span>
                    {String(catalogLength ? activeEventIndex + 1 : 0).padStart(2, "0")} / {String(catalogLength).padStart(2, "0")}
                  </span>
                  <CarouselControls
                    className="hidden md:flex md:justify-end"
                    onPrev={() => stepBy(-1)}
                    onNext={() => stepBy(1)}
                  />
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-400">
              Swipe left or right on the spotlight card (or let the progress bar auto-advance) and scroll right to catch Tronicals next.
            </p>
          </div>
          </div>
        </section>

        <section id="tronicals" className={sectionBaseClasses}>
          <div className="section-scroll section-scroll-edge h-full w-full pr-2">
            <div className="flex h-full flex-col gap-10">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Tronicals Magazine
              </p>
              <h2 className="text-4xl font-semibold text-white md:text-5xl">
                Two issues a year, chronicling the brightest circuitry stories.
              </h2>
              <p className="text-base text-slate-300 md:text-lg">
                Tronicals is the in-house magazine curated by the EEE Department. Each
                biannual issue captures essays, interviews, and prototype diaries straight
                from the labs of NITT. The excerpts below match the official Tronicals
                archive so visitors can download the most recent PDFs without leaving this
                page.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {tronicalsIssues.map((issue) => (
                <article
                  key={`${issue.volume}-${issue.issue}`}
                  className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-white/5 p-5 text-slate-200 shadow-[0_15px_50px_rgba(5,6,17,0.55)] backdrop-blur"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
                    <Image
                      src={issue.image}
                      alt={`${issue.volume} ${issue.issue}`}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 280px, (min-width: 768px) 45vw, 90vw"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.4em] text-cyan-200">
                      {issue.volume}
                    </p>
                    <h3 className="text-2xl font-semibold text-white">{issue.issue}</h3>
                    <p className="text-sm text-slate-400">
                      Published under the Tronicals editorial collective for the respective
                      semester.
                    </p>
                  </div>
                  <a
                    href={issue.pdf}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:border-white hover:bg-white/10"
                  >
                    Download
                  </a>
                </article>
              ))}
            </div>

            <p className="text-sm text-slate-400">
              Looking for earlier issues? Reach out to the Tronicals desk via{" "}
              <a
                href="mailto:eee.currents25@gmail.com"
                className="text-cyan-300 underline-offset-2 hover:underline"
              >
                eee.currents25@gmail.com
              </a>{" "}
              and we will send the full archive.
            </p>
          </div>
          </div>
        </section>
      </main>

      <div className="floating-nav">
        <div className="floating-nav-inner">
          <LogoBadge />
          <nav className="flex-1 min-w-[220px] max-w-[520px] rounded-full border border-white/20 bg-white/10 px-4 py-2 shadow-[0_20px_60px_rgba(3,5,17,0.65)] backdrop-blur">
            <div
              ref={navScrollRef}
              className="nav-scroll hide-scrollbar"
              role="tablist"
              aria-label="Primary sections"
            >
              <span ref={highlightRef} className="nav-highlight" aria-hidden />
              <ul className="relative z-10 flex flex-nowrap items-center gap-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">
                {navItems.map((item, index) => (
                  <li key={item.href}>
                    <a
                      ref={(el) => (navItemRefs.current[index] = el)}
                      href={item.href}
                      className={`nav-link ${activeIndex === index ? "text-white" : ""}`}
                      onClick={(event) => handleNavClick(event, index)}
                      aria-current={activeIndex === index ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
