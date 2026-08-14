import { useRef } from "react";
import { Link } from "react-router-dom";
import {
    HiOutlineArrowLeft,
    HiOutlineArrowRight,
} from "react-icons/hi";

import "./BrandWall.css";

const brands = [
    {
        name: "Japata",
        category: "Gin",
        slug: "japata",
        logo: "/images/brands/japata-logo.png",
    },
    {
        name: "8PM",
        category: "Gin",
        slug: "8pm",
        logo: "/images/brands/8pm-logo.png",
    },
    {
        name: "Action Bitters",
        category: "Bitters",
        slug: "action-bitters",
        logo: "/images/brands/action-bitters-logo.png",
    },
    {
        name: "Best Bitters",
        category: "Bitters",
        slug: "best",
        logo: "/images/brands/best-logo.png",
    },
    {
        name: "Chelsea",
        category: "Gin",
        slug: "chelsea",
        logo: "/images/brands/chelsea-logo.png",
    },
    {
        name: "Hero",
        category: "Beer",
        slug: "hero",
        logo: "/images/brands/hero-logo.png",
    },
    {
        name: "Orijin",
        category: "Bitters",
        slug: "orijin",
        logo: "/images/brands/orijin-logo.png",
    },
    {
        name: "Star",
        category: "Beer",
        slug: "star",
        logo: "/images/brands/star-logo.png",
    },
];

const BrandWall = () => {
    const trackRef = useRef(null);

    const scroll = (direction) => {
        if (!trackRef.current) return;

        const amount = 420;

        trackRef.current.scrollBy({
            left: direction === "left" ? -amount : amount,
            behavior: "smooth",
        });
    };

    return (
        <section className="brand-wall">
            <div className="brand-wall-header container">
                <div className="brand-wall-heading">
                    <span className="section-kicker">
                        04 / OUR BRANDS
                    </span>

                    <h2>
                        NIGERIA'S
                        <br />
                        <span>FINEST.</span>
                        <br />
                        ALL IN ONE PLACE.
                    </h2>
                </div>

                <div className="brand-wall-copy">
                    <p>
                        From the names you've grown up with to the
                        bottles you'll discover next. One collection,
                        built around the drinks Nigerians know.
                    </p>

                    <Link
                        to="/brands"
                        className="brand-wall-link"
                    >
                        Explore all brands
                        <span>↗</span>
                    </Link>
                </div>
            </div>

            <div className="brand-wall-controls container">
                <span>BRAND DIRECTORY</span>

                <div className="brand-wall-arrows">
                    <button
                        type="button"
                        onClick={() => scroll("left")}
                        aria-label="Previous brands"
                    >
                        <HiOutlineArrowLeft />
                    </button>

                    <button
                        type="button"
                        onClick={() => scroll("right")}
                        aria-label="Next brands"
                    >
                        <HiOutlineArrowRight />
                    </button>
                </div>
            </div>

            <div
                ref={trackRef}
                className="brand-wall-track"
            >
                <div className="brand-wall-track-inner">
                    {brands.map((brand, index) => (
                        <Link
                            to={`/brand/${brand.slug}`}
                            className="brand-card"
                            key={brand.slug}
                        >
                            <div className="brand-card-top">
                                <span>
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <span>{brand.category}</span>
                            </div>

                            <div className="brand-card-logo">
                                <img
                                    src={brand.logo}
                                    alt={`${brand.name} logo`}
                                />
                            </div>

                            <div className="brand-card-bottom">
                                <div>
                                    <h3>{brand.name}</h3>

                                    <span>{brand.category}</span>
                                </div>

                                <span className="brand-card-arrow">
                                    ↗
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="brand-wall-values container">
                <div className="brand-value">
                    <span className="brand-value-icon">01</span>

                    <div>
                        <h3>Nigerian Heritage</h3>
                        <p>Proudly local. Globally respected.</p>
                    </div>
                </div>

                <div className="brand-value">
                    <span className="brand-value-icon">02</span>

                    <div>
                        <h3>Quality Assured</h3>
                        <p>Brands and drinks we trust.</p>
                    </div>
                </div>

                <div className="brand-value">
                    <span className="brand-value-icon">03</span>

                    <div>
                        <h3>Wide Variety</h3>
                        <p>Something for every occasion.</p>
                    </div>
                </div>

                <div className="brand-value">
                    <span className="brand-value-icon">04</span>

                    <div>
                        <h3>Built For Us</h3>
                        <p>Made for Nigerian moments.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BrandWall;