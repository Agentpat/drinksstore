import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { getProducts } from "../../services/productService";
import { getCategories } from "../../services/categoryService";

import ProductCard from "../../components/ProductCard/ProductCard";

import "./Shop.css";


/* =========================================
   ANIMATION
========================================= */

const pageReveal = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};


const revealUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};


const heroImageReveal = {
  hidden: {
    opacity: 0,
    scale: 1.06,
  },

  visible: {
    opacity: 1,
    scale: 1,

    transition: {
      duration: 1.2,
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
      delay: index * 0.055,
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};


/* =========================================
   SHOP
========================================= */

const Shop = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [activeCategory, setActiveCategory] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [sort, setSort] =
    useState("popular");


  /* =========================================
     LOAD DATA
  ========================================= */

  useEffect(() => {
    const loadShop = async () => {
      try {
        const [
          productsResponse,
          categoriesResponse,
        ] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        setProducts(
          productsResponse.data || []
        );

        setCategories(
          categoriesResponse.data || []
        );
      } catch (error) {
        console.error(
          "Failed to load shop:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    loadShop();
  }, []);


  /* =========================================
     FILTER + SEARCH + SORT
  ========================================= */

  const filteredProducts = useMemo(() => {
    let result = [...products];


    /* CATEGORY */

    if (activeCategory !== "all") {
      result = result.filter(
        (product) => {

          const productCategory =
            product.category;

          if (!productCategory) {
            return false;
          }

          if (
            typeof productCategory ===
            "object"
          ) {
            return (
              productCategory._id ===
              activeCategory
            );
          }

          return (
            productCategory ===
            activeCategory
          );
        }
      );
    }


    /* SEARCH */

    const query =
      search.trim().toLowerCase();

    if (query) {
      result = result.filter(
        (product) => {

          const name =
            product.name
              ?.toLowerCase() || "";

          const brand =
            product.brand
              ?.toLowerCase() || "";

          const type =
            product.type
              ?.toLowerCase() || "";

          return (
            name.includes(query) ||
            brand.includes(query) ||
            type.includes(query)
          );
        }
      );
    }


    /* SORT */

    if (sort === "price-low") {
      result.sort(
        (a, b) =>
          Number(a.price || 0) -
          Number(b.price || 0)
      );
    }

    if (sort === "price-high") {
      result.sort(
        (a, b) =>
          Number(b.price || 0) -
          Number(a.price || 0)
      );
    }

    if (sort === "newest") {
      result.sort(
        (a, b) =>
          new Date(
            b.createdAt || 0
          ) -
          new Date(
            a.createdAt || 0
          )
      );
    }

    if (sort === "popular") {
      result.sort(
        (a, b) =>
          Number(Boolean(b.featured)) -
          Number(Boolean(a.featured))
      );
    }

    return result;
  }, [
    products,
    activeCategory,
    search,
    sort,
  ]);


  /* =========================================
     LOADING
  ========================================= */

  if (loading) {
    return (
      <section className="shop-loading">
        <span>
          Preparing the collection...
        </span>
      </section>
    );
  }


  return (
    <motion.main
      className="shop-page"

      initial="hidden"
      animate="visible"

      variants={pageReveal}
    >

      {/* =================================
                SHOP HERO
            ================================= */}

      <section className="shop-hero">

        <div className="shop-hero-content container">

          <motion.div
            className="shop-hero-copy"
            variants={revealUp}
          >

            <span className="shop-kicker">
              SHOP
            </span>


            <h1>
              FIND YOUR
              <br />
              <em>NEXT</em> POUR.
            </h1>


            <p>
              Explore our collection of
              spirits, beer, bitters,
              gin and everyday favourites.
            </p>

          </motion.div>


          <motion.div
            className="shop-hero-image"
            variants={heroImageReveal}
          >

            <img
              src="/images/shop/shop-main-hero-bottles.png"
              alt="Selection of drinks"
            />

          </motion.div>

        </div>

      </section>


      {/* =================================
                CATEGORY NAVIGATION
            ================================= */}

      <motion.section
        className="shop-categories"
        variants={revealUp}
      >

        <div className="shop-category-track container">

          <button
            type="button"

            className={
              `shop-category-pill ${activeCategory === "all"
                ? "active"
                : ""
              }`
            }

            onClick={() =>
              setActiveCategory("all")
            }
          >
            All Products
          </button>


          {categories.map(
            (category) => (

              <button
                type="button"

                key={category._id}

                className={
                  `shop-category-pill ${activeCategory ===
                    category._id
                    ? "active"
                    : ""
                  }`
                }

                onClick={() =>
                  setActiveCategory(
                    category._id
                  )
                }
              >
                {category.name}
              </button>

            )
          )}

        </div>

      </motion.section>


      {/* =================================
                PRODUCTS AREA
            ================================= */}

      <section className="shop-products-section">

        <div className="shop-products-header container">

          <motion.div
            className="shop-results"
            variants={revealUp}
          >

            <span>
              01
            </span>

            <i />

            <strong>
              {activeCategory === "all"
                ? "ALL PRODUCTS"
                : categories.find(
                  (category) =>
                    category._id ===
                    activeCategory
                )?.name ||
                "PRODUCTS"}
            </strong>

          </motion.div>


          <motion.div
            className="shop-controls"
            variants={revealUp}
          >

            <label className="shop-search">

              <span>
                Search
              </span>

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Find a drink..."
              />

            </label>


            <label className="shop-sort">

              <span>
                Sort
              </span>

              <select
                value={sort}
                onChange={(event) =>
                  setSort(
                    event.target.value
                  )
                }
              >
                <option value="popular">
                  Popular
                </option>

                <option value="newest">
                  Newest
                </option>

                <option value="price-low">
                  Price: Low
                </option>

                <option value="price-high">
                  Price: High
                </option>
              </select>

            </label>

          </motion.div>

        </div>


        {/* =================================
                    PRODUCT GRID
                ================================= */}

        <div className="shop-product-grid container">

          {filteredProducts.map(
            (product, index) => (

              <motion.div
                key={product._id}
                className="shop-product-item"

                custom={index}

                variants={productReveal}
              >

                <ProductCard
                  product={product}
                  index={index}
                />

              </motion.div>

            )
          )}

        </div>


        {/* =================================
                    EMPTY STATE
                ================================= */}

        {!filteredProducts.length && (
          <motion.div
            className="shop-empty"
            variants={revealUp}
          >

            <span>
              NO MATCHES
            </span>

            <h2>
              NOTHING HERE
              <br />
              <em>YET.</em>
            </h2>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
            >
              Clear filters
            </button>

          </motion.div>
        )}

      </section>


      {/* =================================
                SHOP FOOTER PROMISE
            ================================= */}

      <motion.section
        className="shop-promise"
        variants={revealUp}
      >

        <div className="container shop-promise-grid">

          <div>
            <span>01</span>
            <strong>
              AUTHENTIC
            </strong>
            <p>
              Products from trusted
              brands.
            </p>
          </div>


          <div>
            <span>02</span>
            <strong>
              LOCAL
            </strong>
            <p>
              Built for your
              neighbourhood.
            </p>
          </div>


          <div>
            <span>03</span>
            <strong>
              SIMPLE
            </strong>
            <p>
              Choose your drink
              and order your way.
            </p>
          </div>


          <div>
            <span>04</span>
            <strong>
              SUPPORT
            </strong>
            <p>
              We're here when
              you need us.
            </p>
          </div>

        </div>

      </motion.section>

    </motion.main>
  );
};


export default Shop;