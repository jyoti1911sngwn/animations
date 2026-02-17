import { useState } from "react";
import AnimatedButton from "./AnimatedButton";
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import { motion, AnimatePresence, easeOut } from "framer-motion";

/* ------------------ ANIMATION VARIANTS ------------------ */

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.4 },
  },
};

const items = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

/* ------------------ APP ROOT ------------------ */

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <nav className="nav">
          <div>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/settings">Animations</Link>
          </div>
        </nav>

        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  );
}

/* ------------------ HOME PAGE ------------------ */

function HomePage() {
  const arr = [
    "Stagger list animation",
    "Smooth entrance motion",
    "Framer Motion variants",
    "UI micro-interactions",
  ];

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -40, x: -40 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>Animation Playground</h1>
        <p>Basic entrance and stagger animations using Framer Motion</p>
      </motion.div>

      <AnimatedButton>Primary Animated Button</AnimatedButton>
      <AnimatedButton>Hover & Tap Motion</AnimatedButton>

      <motion.ul variants={container} initial="hidden" animate="visible">
        {arr.map((val) => (
          <motion.li variants={items} key={val}>
            {val}
          </motion.li>
        ))}
      </motion.ul>
    </>
  );
}

/* ------------------ ABOUT PAGE ------------------ */

function AboutPage() {
  return (
    <>
      <h1>Drag Interaction Demo</h1>

      <motion.div
        className="drag-box"
        drag
        dragConstraints={{ left: -80, right: 80, bottom: 80, top: -80 }}
        dragElastic={0.2}
      >
        Drag me
      </motion.div>
    </>
  );
}

/* ------------------ SETTINGS / ANIMATION PAGE ------------------ */

function SettingsPage() {
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState(null);

  const itemsList = [
    {
      id: "Fade animation",
      name: "This expands using layout + AnimatePresence",
    },
    {
      id: "Accordion animation",
      name: "Click to open and close smoothly",
    },
    {
      id: "Layout motion",
      name: "Framer Motion auto animates layout changes",
    },
  ];

  return (
    <>
      <h1>Advanced UI Animations</h1>

      {/* ALERT */}
      <button onClick={() => setOpen((prev) => !prev)}>
        Toggle Notification
      </button>

      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            className="alert"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            Animated alert using AnimatePresence
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACCORDION */}
      <div style={{ marginTop: 30 }}>
        {itemsList.map((val, index) => (
          <div key={index}>
            <motion.div
              className="acc-item"
              layout
              onClick={() => setAcc(acc === index ? null : index)}
            >
              {val.id}
            </motion.div>

            <AnimatePresence>
              {acc === index && (
                <motion.p
                  className="acc-content"
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {val.name}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* LOOP ANIMATION */}
      <motion.button
        className="flower-btn"
        animate={{ scale: [1, 1.4, 1] }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      >
        🟢

      </motion.button>
    </>
  );
}

/* ------------------ PAGE TRANSITION ------------------ */

function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ ease: easeOut, duration: 0.5 }}
    >
      {children}
    </motion.main>
  );
}

/* ------------------ ROUTES ------------------ */

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition>
              <AboutPage />
            </PageTransition>
          }
        />
        <Route
          path="/settings"
          element={
            <PageTransition>
              <SettingsPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
