import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ================= SLIDES DATA ================= */
const slides = [
  {
    title: "Protecting Citizens in a Digital India",
    subtitle: "Information Technology Act, 2000",
    text: `• India’s main cyber law
• Legal recognition to electronic records
• Safer online communication
• Protection from cyber threats`,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
  },
  {
    title: "What is the IT Act?",
    subtitle: "Legal Foundation",
    text: `• Enacted in 2000 by Government of India
• Applies across India
• Covers digital signatures
• Regulates online misuse`,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
  },
  {
    title: "Key Sections You Should Know",
    subtitle: "Important Provisions",
    text: `• Section 43 – Data damage
• Section 66C – Identity theft
• Section 66D – Online fraud
• Section 67 – Obscene content`,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
  },
  {
    title: "Why the IT Act Matters",
    subtitle: "Impact on Society",
    text: `• Reduces cybercrime
• Builds trust in e-banking
• Protects minors
• Supports Digital India`,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
  },
  {
    title: "Common IT Act Violations",
    subtitle: "Student-Level Examples",
    text: `• Hacking social accounts
• Cyberbullying
• Fake profiles
• Data misuse`,
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7",
  },
  {
    title: "Penalties & Punishments",
    subtitle: "Consequences",
    text: `• Fine up to ₹5 lakh
• Imprisonment up to 3 years
• Account suspension
• Criminal record`,
    image: "https://images.unsplash.com/photo-1600267165477-6d4cc741b379",
  },
  {
    title: "Your Role as a Digital Citizen",
    subtitle: "Responsibility & Ethics",
    text: `• Use strong passwords
• Respect privacy
• Avoid piracy
• Report cybercrime`,
    image: "https://images.unsplash.com/photo-1600267165477-6d4cc741b379",
  },
  {
    title: "Conclusion",
    subtitle: "Key Takeaways",
    text: `• IT Act ensures digital safety
• Cyber laws protect users
• Awareness prevents cybercrime
• Responsible technology use matters`,
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
  },
  {
    title: "Thank You",
    subtitle: "Any Questions?",
    text: `• Thank you for listening
• Stay safe online
• Follow cyber laws
• Be a responsible digital citizen`,
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
];

/* ============== ANIMATIONS ================== */
const slideVariants = {
  initial: { opacity: 0, scale: 0.95, filter: "blur(8px)" },
  animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, scale: 0.9, filter: "blur(8px)" },
};

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

export default function App() {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);

  const nextSlide = () => index < slides.length - 1 && setIndex(index + 1);
  const prevSlide = () => index > 0 && setIndex(index - 1);

  /* KEYBOARD NAVIGATION */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "f") document.documentElement.requestFullscreen();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index]);

  /* SWIPE (MOBILE) */
  const handleTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) nextSlide();
    if (diff < -50) prevSlide();
    startX.current = null;
  };

  return (
    <div
      className="w-screen h-screen bg-black text-white overflow-hidden relative"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* BACKGROUND */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute inset-0 bg-gradient-to-br from-[#0d1b2a]/40 via-black to-black"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          variants={slideVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.8 }}
          className="w-full h-full flex relative z-10"
        >
          {/* TEXT */}
          <div className="w-1/2 flex flex-col justify-center px-16">
            <motion.h1
              variants={textVariants}
              initial="hidden"
              animate="show"
              custom={0}
              className="text-5xl font-bold mb-4"
            >
              {slides[index].title}
            </motion.h1>

            <motion.h2
              variants={textVariants}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-xl uppercase tracking-widest text-gray-400 mb-6"
            >
              {slides[index].subtitle}
            </motion.h2>

            <motion.ul
              variants={textVariants}
              initial="hidden"
              animate="show"
              custom={2}
              className="list-disc pl-6 space-y-2 text-lg text-gray-300 max-w-xl"
            >
              {slides[index].text.split("\n").map((point, i) => (
                <li key={i}>{point.replace("• ", "")}</li>
              ))}
            </motion.ul>
          </div>

          {/* IMAGE */}
          <motion.div className="w-1/2 relative overflow-hidden">
            <motion.img
              src={slides[index].image}
              alt=""
              className="w-full h-full object-cover grayscale"
              whileHover={{ scale: 1.05 }}
            />
            <div className="absolute inset-0 bg-black/60" />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* CONTROLS – BOTTOM RIGHT */}
      <div className="fixed bottom-6 right-6 flex gap-4 z-50">
        <motion.button
          whileHover={{ scale: 1.12, boxShadow: "0 0 18px rgba(0,180,216,0.6)" }}
          whileTap={{ scale: 0.95 }}
          onClick={prevSlide}
          className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-[#00b4d8]/40 text-[#00b4d8] text-xl"
        >
          ←
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.12, boxShadow: "0 0 18px rgba(0,180,216,0.6)" }}
          whileTap={{ scale: 0.95 }}
          onClick={nextSlide}
          className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-[#00b4d8]/40 text-[#00b4d8] text-xl"
        >
          →
        </motion.button>
      </div>
    </div>
  );
}
