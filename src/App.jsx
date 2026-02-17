import { useState } from "react";
import AnimatedButton from "./AnimatedButton";
import "./App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, easeOut } from "motion/react";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 1 },
  },
};

const items = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="app">
          <nav className="nav">
            <div>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/settings">Settings</Link>
            </div>
          </nav>
          <AnimatedRoutes />
        </div>
      </BrowserRouter>
    </>
  );
}

function HomePage() {
  const arr = ["green ", "green is green", "grass is green", "greass is grass"];
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -40, x: -40 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 1, ease: "easeInOut" }}
      >
        <h1>hello!! </h1>
      </motion.div>

      <AnimatedButton>Get Started..</AnimatedButton>
      <AnimatedButton>Click</AnimatedButton>
      <motion.ul
        variants={container}
        initial="hidden"
        animate="visible"
        // initial={{ opacity: 0 }}
        // animate={{ opacity: 1 }}
        // transition={{ duration: 1 }}
      >
        {arr.map((val) => (
          <motion.li
            variants={items}
            key={val}
            // initial={{ opacity: 0 }}
            // animate={{ opacity: 1 }}
            // transition={{ duration: 1 }}
          >
            {val}
          </motion.li>
        ))}
      </motion.ul>
    </>
  );
}

function AboutPage() {
  return (
    <motion.div
      drag
      dragConstraints={{ left: -80, right: 80, bottom: 80, top: -80 }}
      dragElastic={0.2}
    >
      Drag me!!
    </motion.div>
  );
}

function SettingsPage() {
  const [open, setOpen] = useState(false);
  const [acc, setAcc] = useState(null);
  const itemsList = [
    { id: "item 1", name: "this is item 1 " },
    { id: "item 2", name: "this is item 2 " },
    { id: "item 3", name: "this is item 3 " },
  ];
  return (
    <>
      <button onClick={(prev) => setOpen(!prev)}>Toggle</button>
      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 1 }}
          >
            This is alert
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        {itemsList.map((val, id) => (
          <>
            <motion.div
              key={id}
              layout
              onClick={(prev) => setAcc(prev === id ? null : id)}
            >
              {val.id}
            </motion.div>
            <AnimatePresence>
              {acc === id && <motion.p layout>{val.name}</motion.p>}
            </AnimatePresence>
          </>
        ))}
      </div>
      <motion.button
        animate={{ scale: [1, 1.5, 1] }}
        transition={{
          duration: 1,
          repeat: Infinity,
          repeatType: "reverse",
          // repeatDelay: 5
        }}
      >
        🌸
      </motion.button>
    </>
  );
}

function PageTransition({ children }) {
  return (
    <motion.main 
    initial={{opacity: 0 , x: 20}} 
    animate={{opacity: 1, x:0}} 
    transition={{ease: easeOut , duration: 1}} 
    exit={{opacity: 0, x:-20}}>
      {children}
    </motion.main>
  );
}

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
