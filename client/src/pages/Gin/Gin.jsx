import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import "./Gin.css";


/* =========================================
   GIN PRODUCTS
========================================= */

const ginProducts = [
    {
        name: "Chelsea Gin",
        type: "London Dry Gin",
        volume: "70cl",
        image: "/images/products/gin/chelsea-gin.png",
    },

    {
        name: "8PM Premium Gin",
        type: "Premium Gin",
        volume: "70cl",
        image: "/images/products/gin/8pm-gin.png",
    },

    {
        name: "Gordon's Gin",
        type: "London Dry Gin",
        volume: "70cl",
        image: "/images/products/gin/gordons-gin.png",
    },

    {
        name: "Hayman's Gin",
        type: "London Dry Gin",
        volume: "70cl",
        image: "/images/products/gin/haymans-gin.png",
    },
];


/* =========================================
   ANIMATION
========================================= */

const heroContent = {
    hidden: {},

    visible: {
        transition: {
            delayChildren: 0.25,
            staggerChildren: 0.1,
        },
    },
};


const revealUp = {
    hidden: {
        opacity: 0,
        y: 35,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.85,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


const heroImage = {
    hidden: {
        opacity: 0,
        scale: 1.08,
    },

    visible: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


const productReveal = {
    hidden: {
        opacity: 0,
        y: 35,
    },

    visible: (index) => ({
        opacity: 1,
        y: 0,

        transition: {
            delay: index * 0.08,
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};


/* =========================================
   GIN PAGE
========================================= */

const Gin = () => {
    return (
        <main className="gin-page">

            {/* =================================
                HERO
            ================================= */}

            <section className="gin-hero">

                <motion.div
                    className="gin-hero-image"
                    variants={heroImage}
                    initial="hidden"
                    animate="visible"
                >
                    <img
                        src="/images/gin/gin-hero.jpg"
                        alt="Premium gin served with lime and rosemary"
                    />
                </motion.div>


                <div className="gin-hero-overlay" />


                <motion.div
                    className="gin-hero-content container"
                    variants={heroContent}
                    initial="hidden"
                    animate="visible"
                >

                    <motion.div
                        className="gin-hero-copy"
                        variants={revealUp}
                    >

                        <span className="gin-kicker">
                            01 / THE GIN COLLECTION
                        </span>


                        <h1>
                            THE SPIRIT
                            <br />
                            OF THE
                            <br />
                            <em>POUR.</em>
                        </h1>


                        <p>
                            Crisp. Familiar. Unmistakably gin.
                            Discover the bottles behind the
                            classic pour.
                        </p>


                        <Link
                            to="/shop?category=gin"
                            className="gin-primary-button"
                        >
                            Shop Gin

                            <span>
                                ↗
                            </span>
                        </Link>

                    </motion.div>


                    <motion.div
                        className="gin-hero-index"
                        variants={revealUp}
                    >

                        <span>
                            01
                        </span>

                        <div />

                        <p>
                            LONDON DRY
                            <br />
                            PREMIUM
                            <br />
                            EVERYDAY
                        </p>

                    </motion.div>

                </motion.div>


                <div className="gin-hero-bottom">

                    <span>
                        SCROLL TO EXPLORE
                    </span>

                    <span>
                        GIN / 01
                    </span>

                </div>

            </section>


            {/* =================================
                COLLECTION
            ================================= */}

            <section className="gin-collection">

                <div className="container">

                    <motion.div
                        className="gin-section-header"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}
                        variants={revealUp}
                    >

                        <div>

                            <span className="gin-kicker">
                                02 / THE COLLECTION
                            </span>

                            <h2>
                                PICK YOUR
                                <br />
                                <em>POUR.</em>
                            </h2>

                        </div>


                        <p>
                            From everyday favourites to
                            premium bottles, find a gin that
                            fits the moment.
                        </p>

                    </motion.div>


                    <div className="gin-products-grid">

                        {ginProducts.map(
                            (product, index) => (

                                <motion.article
                                    key={product.name}

                                    className="gin-product-card"

                                    custom={index}

                                    variants={productReveal}

                                    initial="hidden"

                                    whileInView="visible"

                                    viewport={{
                                        once: true,
                                        amount: 0.15,
                                    }}

                                    whileHover={{
                                        y: -8,
                                    }}
                                >

                                    <div className="gin-product-image">

                                        <span className="gin-product-number">
                                            {String(
                                                index + 1
                                            ).padStart(2, "0")}
                                        </span>


                                        <motion.img
                                            src={product.image}
                                            alt={product.name}

                                            whileHover={{
                                                scale: 1.045,
                                            }}

                                            transition={{
                                                duration: 0.5,
                                                ease: [
                                                    0.16,
                                                    1,
                                                    0.3,
                                                    1,
                                                ],
                                            }}
                                        />


                                        <Link
                                            to="/shop?category=gin"
                                            className="gin-product-arrow"
                                            aria-label={`Shop ${product.name}`}
                                        >
                                            ↗
                                        </Link>

                                    </div>


                                    <div className="gin-product-info">

                                        <div>

                                            <h3>
                                                {product.name}
                                            </h3>

                                            <p>
                                                {product.type}
                                            </p>

                                        </div>


                                        <span>
                                            {product.volume}
                                        </span>

                                    </div>

                                </motion.article>

                            )
                        )}

                    </div>

                </div>

            </section>


            {/* =================================
                EDITORIAL
            ================================= */}

            <section className="gin-editorial">

                <div className="gin-editorial-grid container">

                    <motion.div
                        className="gin-editorial-image"
                        initial={{
                            opacity: 0,
                            scale: 1.04,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}
                        transition={{
                            duration: 1.1,
                            ease: [
                                0.16,
                                1,
                                0.3,
                                1,
                            ],
                        }}
                    >

                        <img
                            src="/images/gin/gin-pour.jpg"
                            alt="Gin with lime and rosemary"
                        />

                    </motion.div>


                    <motion.div
                        className="gin-editorial-copy"

                        initial="hidden"
                        whileInView="visible"

                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}

                        variants={heroContent}
                    >

                        <motion.span
                            className="gin-kicker"
                            variants={revealUp}
                        >
                            03 / THE PERFECT POUR
                        </motion.span>


                        <motion.h2
                            variants={revealUp}
                        >
                            SIMPLE
                            <br />
                            <em>INGREDIENTS.</em>
                            <br />
                            BIG MOMENT.
                        </motion.h2>


                        <motion.p
                            variants={revealUp}
                        >
                            Gin doesn't need much. Ice.
                            A good garnish. A clean glass.
                            And the right bottle.
                        </motion.p>


                        <motion.div
                            className="gin-editorial-details"
                            variants={revealUp}
                        >

                            <div>
                                <span>01</span>
                                <strong>
                                    ICE
                                </strong>
                            </div>

                            <div>
                                <span>02</span>
                                <strong>
                                    GIN
                                </strong>
                            </div>

                            <div>
                                <span>03</span>
                                <strong>
                                    GARNISH
                                </strong>
                            </div>

                        </motion.div>

                    </motion.div>

                </div>

            </section>


            {/* =================================
                CTA
            ================================= */}

            <motion.section
                className="gin-cta"

                initial={{
                    opacity: 0,
                    y: 25,
                }}

                whileInView={{
                    opacity: 1,
                    y: 0,
                }}

                viewport={{
                    once: true,
                    amount: 0.25,
                }}

                transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                }}
            >

                <div className="container gin-cta-inner">

                    <div>

                        <span className="gin-kicker">
                            READY WHEN YOU ARE
                        </span>

                        <h2>
                            FIND YOUR
                            <br />
                            <em>GIN.</em>
                        </h2>

                    </div>


                    <Link
                        to="/shop?category=gin"
                        className="gin-cta-button"
                    >
                        Explore Gin

                        <span>
                            ↗
                        </span>
                    </Link>

                </div>

            </motion.section>

        </main>
    );
};


export default Gin;