;

export const staggerContainer = {
    hidden : {},
    show : {
        transition : {
            staggerChildren : 0.4,
        },
    },
} ;
export const fadrUp = {
    hidden : {
        y:30,
        opacity : 0,
        fliter : "blur(8px)",
    },
    show: {
        y:0,
        opacity : 1,
        fliter : "blur(0)",
        transition : {
            duration : 0.7,
            easing : "easeOut",
        },
    },
};

export const fadrIn = {
    hidden : {
        opacity : 0,
        fliter : "blur(8px)",
    },
    show: {
        opacity : 1,
        fliter : "blur(0)",
        transition : {
            duration : 0.7,
            easing : "easeOut",
        },
    },
};