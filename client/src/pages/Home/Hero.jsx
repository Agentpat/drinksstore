import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import "./Hero.css";

/* =========================================
   ANIMATION VARIANTS
========================================= */

const heroContent = {
    hidden: {},

    visible: {
        transition: {
            delayChildren: 0.25,
            staggerChildren: 0.11,
        },
    },
};


const revealUp = {
    hidden: {
        opacity: 0,
        y: 34,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


const heroImage = {
    hidden: {
        opacity: 0,
        scale: 1.06,
    },

    visible: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 1.7,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


const sideReveal = {
    hidden: {
        opacity: 0,
        x: 20,
    },

    visible: {
        opacity: 1,
        x: 0,

        transition: {
            delay: 0.8,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


const bottomReveal = {
    hidden: {
        opacity: 0,
        y: 14,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            delay: 1.15,
            duration: 0.7,
            ease: "easeOut",
        },
    },
};


/* =========================================
   HERO COMPONENT
========================================= */

const Hero = () => {
    return (
        <section className="hero">

            {/* =================================
                BACKGROUND IMAGE
            ================================= */}

            <motion.div
                className="hero-background"
                variants={heroImage}
                initial="hidden"
                animate="visible"
            >
                <img
                    src="/images/hero/hero-bar.jpg"
                    alt="Nigerian drinks arranged in a cinematic bar setting"
                />
            </motion.div>


            {/* =================================
                CINEMATIC OVERLAY
            ================================= */}

            <div className="hero-overlay" />


            {/* =================================
                MAIN HERO CONTENT
            ================================= */}

            <motion.div
                className="hero-content container"
                variants={heroContent}
                initial="hidden"
                animate="visible"
            >

                {/* =================================
                    HERO COPY
                ================================= */}

                <div className="hero-copy">

                    <motion.p
                        className="hero-eyebrow"
                        variants={revealUp}
                    >
                        <span />

                        NIGERIAN SPIRITS
                        {" · "}
                        BEER
                        {" · "}
                        BITTERS
                    </motion.p>


                    <motion.h1
                        variants={revealUp}
                    >
                        MADE
                        <br />

                        FOR OUR
                        <br />

                        <em>
                            MOMENTS.
                        </em>
                    </motion.h1>


                    <motion.p
                        className="hero-description"
                        variants={revealUp}
                    >
                        The bottles we know.
                        The drinks we grew up with.

                        <br />

                        All in one place.
                    </motion.p>


                    <motion.div
                        className="hero-actions"
                        variants={revealUp}
                    >

                        <Link
                            to="/shop"
                            className="
                                hero-button
                                hero-button-primary
                            "
                        >
                            Shop Drinks

                            <span>
                                ↗
                            </span>
                        </Link>


                        <Link
                            to="/brands"
                            className="
                                hero-button
                                hero-button-secondary
                            "
                        >
                            Explore Brands
                        </Link>

                    </motion.div>

                </div>


                {/* =================================
                    EDITORIAL SIDE ELEMENT
                ================================= */}

                <motion.div
                    className="hero-side"
                    variants={sideReveal}
                    initial="hidden"
                    animate="visible"
                >

                    <div className="hero-side-line" />

                    <span>
                        01
                    </span>

                    <p>
                        LOCAL
                        <br />

                        LIQUOR.
                        <br />

                        BIG ENERGY.
                    </p>

                </motion.div>

            </motion.div>


            {/* =================================
                BOTTOM INFORMATION
            ================================= */}

            <motion.div
                className="hero-bottom"
                variants={bottomReveal}
                initial="hidden"
                animate="visible"
            >

                <div className="hero-scroll">

                    <span className="hero-scroll-line" />

                    <span>
                        SCROLL TO EXPLORE
                    </span>

                </div>


                <div className="hero-location">

                    <span>
                        LAGOS
                    </span>

                    <span>
                        NIGERIA
                    </span>

                </div>

            </motion.div>

        </section>
    );
};

export default Hero;