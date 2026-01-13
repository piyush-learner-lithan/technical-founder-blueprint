export const TRANSITIONS = {
    // Spring physics for "Antigravity" feel
    spring: {
        type: "spring",
        stiffness: 100, // Reduced stiffness for floaty feel
        damping: 20,    // Sufficient damping to prevent chaotic oscillation
        mass: 1,
    },
    softSpring: {
        type: "spring",
        stiffness: 70,
        damping: 15,
    },
    snap: {
        type: "spring",
        stiffness: 300,
        damping: 30,
    },
};

export const VARIANTS = {
    // Page Transitions
    page: {
        initial: { opacity: 0, scale: 0.98 },
        animate: { opacity: 1, scale: 1, transition: TRANSITIONS.spring },
        exit: { opacity: 0, scale: 1.02, transition: { duration: 0.2 } },
    },
    // Container stagger
    container: {
        animate: {
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.1,
            },
        },
    },
    // Element enter with float
    floatUp: {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1, transition: TRANSITIONS.spring },
    },
};
