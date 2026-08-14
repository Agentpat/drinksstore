import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import "./EverydayPour.css";


/* =========================================
   SACHET PRODUCTS
========================================= */

const sachetProducts = [
    {
        name: "Best Bitters",
        type: "Original Bitters",
        volume: "100ml",
        image: "/images/products/best-bitters.jpg",
    },

    {
        name: "Action Bitters",
        type: "Alcoholic Drink",
        volume: "100ml",
        image: "/images/products/action-bitters-sachet.jpg",
    },

    {
        name: "Orijin Bitters",
        type: "Spirit Drink",
        volume: "100ml",
        image: "/images/products/orijin-bitters-sachet.jpg",
    },

    {
        name: "Chelsea Dry Gin",
        type: "London Dry Gin",
        volume: "100ml",
        image: "/images/products/chelsea-gin-sachet.jpg",
    },

    {
        name: "8PM Premium Gin",
        type: "Premium Gin",
        volume: "100ml",
        image: "/images/products/8pm-premium-gin-sachet.jpg",
    },
];


/* =========================================
   SECTION CHOREOGRAPHY
========================================= */

const sectionContainer = {
    hidden: {},

    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};


/* =========================================
   TEXT REVEAL
========================================= */

const revealUp = {
    hidden: {
        opacity: 0,
        y: 38,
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


/* =========================================
   MAIN VISUAL REVEAL
========================================= */

const visualReveal = {
    hidden: {
        opacity: 0,
        scale: 0.97,
    },

    visible: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 1.15,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


/* =========================================
   IMAGE REVEAL
========================================= */

const imageReveal = {
    hidden: {
        scale: 1.08,
    },

    visible: {
        scale: 1,

        transition: {
            duration: 1.4,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


/* =========================================
   STAMP REVEAL
========================================= */

const stampReveal = {
    hidden: {
        opacity: 0,
        scale: 0.85,
        rotate: -8,
    },

    visible: {
        opacity: 1,
        scale: 1,
        rotate: -3,

        transition: {
            delay: 0.65,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


/* =========================================
   NOTE REVEAL
========================================= */

const noteReveal = {
    hidden: {
        opacity: 0,
        x: 20,
    },

    visible: {
        opacity: 1,
        x: 0,

        transition: {
            delay: 0.8,
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


/* =========================================
   PRODUCT CARD REVEAL
========================================= */

const productReveal = {
    hidden: {
        opacity: 0,
        x: 45,
        scale: 0.97,
    },

    visible: (index) => ({
        opacity: 1,
        x: 0,
        scale: 1,

        transition: {
            delay: index * 0.09,
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};


/* =========================================
   EVERYDAY POUR
========================================= */

const EverydayPour = () => {
    return (
        <motion.section
            className="everyday-pour"

            initial="hidden"

            whileInView="visible"

            viewport={{
                once: true,
                amount: 0.12,
            }}

            variants={sectionContainer}
        >

            {/* =================================
                MAIN EDITORIAL AREA
            ================================= */}

            <div className="everyday-main container">

                {/* =================================
                    COPY
                ================================= */}

                <motion.div
                    className="everyday-copy"
                    variants={revealUp}
                >

                    <span className="section-kicker">
                        03 / THE EVERYDAY POUR
                    </span>


                    <h2>
                        SMALL
                        <br />

                        PACKS.
                        <br />

                        <em>
                            BIG CULTURE.
                        </em>
                    </h2>


                    <p>
                        From sachets to bitters, these are
                        the everyday favourites that keep
                        the streets moving. Familiar bottles.
                        Familiar moments.
                    </p>


                    <Link
                        to="/shop?category=sachet-drinks"
                        className="everyday-button"
                    >
                        Explore Sachet Drinks

                        <span>
                            ↗
                        </span>
                    </Link>

                </motion.div>


                {/* =================================
                    MAIN VISUAL
                ================================= */}

                <motion.div
                    className="everyday-visual"
                    variants={visualReveal}
                >

                    <motion.img
                        src="/images/categories/sachet-drinks.jpg"

                        alt="Sachet drinks collection"

                        variants={imageReveal}
                    />


                    <div className="everyday-visual-overlay" />


                    {/* =================================
                        COLLECTION STAMP
                    ================================= */}

                    <motion.div
                        className="everyday-stamp"
                        variants={stampReveal}
                    >

                        <span>
                            THE
                        </span>

                        <strong>
                            EVERYDAY
                        </strong>

                        <span>
                            COLLECTION
                        </span>

                    </motion.div>


                    {/* =================================
                        IMAGE NOTE
                    ================================= */}

                    <motion.div
                        className="everyday-note"
                        variants={noteReveal}
                    >

                        REAL PEOPLE
                        <br />
                        REAL MOMENTS

                    </motion.div>

                </motion.div>

            </div>


            {/* =========================================
                SACHET PRODUCTS
            ========================================= */}

            <div className="sachet-products">

                {/* =================================
                    PRODUCTS HEADER
                ================================= */}

                <motion.div
                    className="sachet-products-header container"
                    variants={revealUp}
                >

                    <span>
                        EVERYDAY FAVOURITES
                    </span>

                    <span>
                        {String(
                            sachetProducts.length
                        ).padStart(2, "0")}{" "}
                        PRODUCTS
                    </span>

                </motion.div>


                {/* =================================
                    PRODUCT TRACK
                ================================= */}

                <div className="sachet-track">

                    <motion.div
                        className="sachet-track-inner"
                    >

                        {sachetProducts.map(
                            (product, index) => (

                                <motion.article
                                    key={product.name}

                                    className="sachet-card"

                                    custom={index}

                                    variants={productReveal}

                                    whileHover={{
                                        y: -8,

                                        transition: {
                                            duration: 0.25,
                                            ease: "easeOut",
                                        },
                                    }}
                                >

                                    {/* =================================
                                        PRODUCT IMAGE
                                    ================================= */}

                                    <div className="sachet-card-image">

                                        <span className="sachet-card-number">
                                            {String(
                                                index + 1
                                            ).padStart(
                                                2,
                                                "0"
                                            )}
                                        </span>


                                        <motion.img
                                            src={product.image}

                                            alt={product.name}

                                            whileHover={{
                                                scale: 1.045,
                                            }}

                                            transition={{
                                                duration: 0.45,

                                                ease: [
                                                    0.16,
                                                    1,
                                                    0.3,
                                                    1,
                                                ],
                                            }}
                                        />


                                        {/* =================================
                                            ADD BUTTON
                                        ================================= */}

                                        <motion.button
                                            type="button"

                                            className="sachet-add"

                                            aria-label={
                                                `Add ${product.name}`
                                            }

                                            whileHover={{
                                                scale: 1.08,
                                            }}

                                            whileTap={{
                                                scale: 0.92,
                                            }}
                                        >
                                            +
                                        </motion.button>

                                    </div>


                                    {/* =================================
                                        PRODUCT INFORMATION
                                    ================================= */}

                                    <div className="sachet-card-info">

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

                    </motion.div>

                </div>

            </div>

        </motion.section>
    );
};


export default EverydayPour;