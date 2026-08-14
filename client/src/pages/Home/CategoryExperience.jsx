import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

import { getCategories } from "../../services/categoryService";

import "./CategoryExperience.css";


/* =========================================
   SECTION REVEAL
========================================= */

const sectionContainer = {
    hidden: {},

    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};


const revealUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


/* =========================================
   CATEGORY IMAGE
========================================= */

const imageVariants = {
    initial: {
        opacity: 0,
        scale: 1.06,
    },

    animate: {
        opacity: 1,
        scale: 1,

        transition: {
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
        },
    },

    exit: {
        opacity: 0,
        scale: 1.025,

        transition: {
            duration: 0.35,
            ease: "easeInOut",
        },
    },
};


/* =========================================
   CATEGORY CONTENT
========================================= */

const categoryContent = {
    initial: {
        opacity: 0,
        y: 18,
    },

    animate: {
        opacity: 1,
        y: 0,

        transition: {
            delay: 0.15,
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
        },
    },

    exit: {
        opacity: 0,
        y: -10,

        transition: {
            duration: 0.25,
        },
    },
};


/* =========================================
   CATEGORY EXPERIENCE
========================================= */

const CategoryExperience = () => {
    const [categories, setCategories] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loading, setLoading] = useState(true);


    /* =========================================
       LOAD CATEGORIES
    ========================================== */

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response = await getCategories();

                setCategories(response.data || []);
            } catch (error) {
                console.error(
                    "Failed to load categories:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        loadCategories();
    }, []);


    /* =========================================
       ACTIVE CATEGORY
    ========================================== */

    const activeCategory =
        categories[activeIndex];


    /* =========================================
       LOADING
    ========================================== */

    if (loading) {
        return (
            <section className="category-experience">

                <div className="category-loading">

                    <motion.span
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        transition={{
                            duration: 0.5,
                        }}
                    >
                        Loading the collection...
                    </motion.span>

                </div>

            </section>
        );
    }


    /* =========================================
       EMPTY STATE
    ========================================== */

    if (!categories.length) {
        return null;
    }


    /* =========================================
       RENDER
    ========================================== */

    return (
        <motion.section
            className="category-experience"

            initial="hidden"

            whileInView="visible"

            viewport={{
                once: true,
                amount: 0.18,
            }}

            variants={sectionContainer}
        >

            {/* =================================
                SECTION HEADER
            ================================= */}

            <motion.div
                className="category-top container"
                variants={revealUp}
            >

                <div>

                    <span className="section-kicker">
                        01 / THE COLLECTION
                    </span>

                    <h2>
                        WHAT ARE
                        <br />
                        YOU <em>INTO?</em>
                    </h2>

                </div>


                <p className="category-intro">
                    From the bottle you know to the one
                    you're about to discover. Find your drink.
                </p>

            </motion.div>


            {/* =================================
                CATEGORY STAGE
            ================================= */}

            <motion.div
                className="category-stage"
                variants={revealUp}
            >

                {/* =================================
                    ACTIVE IMAGE
                ================================= */}

                <div className="category-image">

                    <AnimatePresence mode="wait">

                        <motion.img
                            key={activeCategory._id}

                            src={activeCategory.image}

                            alt={activeCategory.name}

                            variants={imageVariants}

                            initial="initial"

                            animate="animate"

                            exit="exit"
                        />

                    </AnimatePresence>


                    <div className="category-image-overlay" />


                    {/* =================================
                        ACTIVE CATEGORY CONTENT
                    ================================= */}

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={activeCategory._id}
                            className="category-image-content"

                            variants={categoryContent}

                            initial="initial"

                            animate="animate"

                            exit="exit"
                        >

                            <span>
                                SHOP COLLECTION
                            </span>

                            <h3>
                                {activeCategory.name}
                            </h3>

                            <p>
                                {activeCategory.description}
                            </p>

                            <Link
                                to={`/shop?category=${activeCategory.slug}`}
                                className="category-shop-link"
                            >
                                Explore{" "}
                                {activeCategory.name}

                                <span>
                                    ↗
                                </span>
                            </Link>

                        </motion.div>

                    </AnimatePresence>

                </div>


                {/* =================================
                    CATEGORY SELECTOR
                ================================= */}

                <motion.div
                    className="category-selector"
                    variants={revealUp}
                >

                    <div className="category-selector-inner">

                        {categories.map(
                            (category, index) => {

                                const isActive =
                                    index === activeIndex;

                                return (
                                    <motion.button
                                        key={category._id}

                                        type="button"

                                        className={
                                            `category-item ${isActive
                                                ? "active"
                                                : ""
                                            }`
                                        }

                                        onClick={() =>
                                            setActiveIndex(index)
                                        }

                                        whileHover={{
                                            x: 5,
                                        }}

                                        whileTap={{
                                            scale: 0.98,
                                        }}

                                        transition={{
                                            duration: 0.2,
                                        }}
                                    >

                                        <span className="category-number">
                                            {String(
                                                index + 1
                                            ).padStart(
                                                2,
                                                "0"
                                            )}
                                        </span>


                                        <span className="category-name">
                                            {category.name}
                                        </span>


                                        <span className="category-arrow">
                                            ↗
                                        </span>

                                    </motion.button>
                                );
                            }
                        )}

                    </div>

                </motion.div>

            </motion.div>

        </motion.section>
    );
};


export default CategoryExperience;