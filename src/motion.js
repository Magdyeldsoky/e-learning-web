// Shared entrance animations for scroll-reveal sections.
export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

export const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
};
