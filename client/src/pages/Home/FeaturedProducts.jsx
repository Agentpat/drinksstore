import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard/ProductCard";

import "./FeaturedProducts.css";


/* =========================================
   SECTION CHOREOGRAPHY
========================================= */

const sectionContainer = {
    hidden: {},

    visible: {
        transition: {
            delayChildren: 0.05,
            staggerChildren: 0.1,
        },
    },
};


/* =========================================
   HEADER REVEAL
========================================= */

const headerReveal = {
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


/* =========================================
   VIEW ALL REVEAL
========================================= */

const actionReveal = {
    hidden: {
        opacity: 0,
        x: 25,
    },

    visible: {
        opacity: 1,
        x: 0,

        transition: {
            delay: 0.35,
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};


/* =========================================
   PRODUCT TRACK REVEAL
========================================= */

const trackReveal = {
    hidden: {
        opacity: 0,
        y: 45,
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
   PRODUCT CARD ENTRANCE
========================================= */

const productReveal = {
    hidden: {
        opacity: 0,
        y: 55,
        scale: 0.96,
    },

    visible: (index) => ({
        opacity: 1,
        y: 0,
        scale: 1,

        transition: {
            delay: index * 0.09,
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
        },
    }),
};


/* =========================================
   FOOTER REVEAL
========================================= */

const footerReveal = {
    hidden: {
        opacity: 0,
        y: 18,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            delay: 0.55,
            duration: 0.7,
            ease: "easeOut",
        },
    },
};


/* =========================================
   FEATURED PRODUCTS
========================================= */

const FeaturedProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);


    /* =========================================
       LOAD PRODUCTS
    ========================================== */

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const response = await getProducts();

                const featured = (
                    response.data || []
                ).filter(
                    (product) =>
                        product.featured ||
                        product.bestseller
                );

                setProducts(featured);
            } catch (error) {
                console.error(
                    "Failed to load products:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, []);


    /* =========================================
       LOADING
    ========================================== */

    if (loading) {
        return (
            <section className="featured-products">

                <motion.div
                    className="featured-loading"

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
                    Loading favourites...
                </motion.div>

            </section>
        );
    }


    /* =========================================
       EMPTY
    ========================================== */

    if (!products.length) {
        return null;
    }


    /* =========================================
       RENDER
    ========================================== */

    return (
        <motion.section
            className="featured-products"

            initial="hidden"

            whileInView="visible"

            viewport={{
                once: true,
                amount: 0.15,
            }}

            variants={sectionContainer}
        >

            {/* =================================
                HEADER
            ================================= */}

            <div className="featured-header container">

                <motion.div
                    variants={headerReveal}
                >

                    <span className="section-kicker">
                        02 / CUSTOMER FAVOURITES
                    </span>


                    <h2>
                        THE BOTTLES
                        <br />
                        <em>EVERYONE</em> KNOWS.
                    </h2>

                </motion.div>


                {/* =================================
                    VIEW ALL
                ================================= */}

                <motion.div
                    variants={actionReveal}
                >

                    <Link
                        to="/shop"
                        className="featured-view-all"
                    >
                        View all drinks

                        <span>
                            ↗
                        </span>
                    </Link>

                </motion.div>

            </div>


            {/* =================================
                PRODUCTS TRACK
            ================================= */}

            <motion.div
                className="products-track"
                variants={trackReveal}
            >

                <motion.div
                    className="products-track-inner"
                >

                    {products.map(
                        (product, index) => (
                            <motion.div
                                key={product._id}

                                className="featured-product-item"

                                custom={index}

                                variants={productReveal}

                                initial="hidden"

                                animate="visible"

                                whileHover={{
                                    y: -8,
                                    transition: {
                                        duration: 0.25,
                                        ease: "easeOut",
                                    },
                                }}
                            >

                                <ProductCard
                                    product={product}
                                    index={index}
                                />

                            </motion.div>
                        )
                    )}

                </motion.div>

            </motion.div>


            {/* =================================
                SECTION FOOTER
            ================================= */}

            <motion.div
                className="featured-footer container"
                variants={footerReveal}
            >

                <div className="featured-scroll-label">

                    <span />

                    DRAG TO EXPLORE

                </div>


                <div className="featured-count">

                    {String(
                        products.length
                    ).padStart(2, "0")}

                    {" "}

                    FAVOURITES

                </div>

            </motion.div>

        </motion.section>
    );
};


export default FeaturedProducts;