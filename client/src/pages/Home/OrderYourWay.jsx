import { Link } from "react-router-dom";
import {
    HiOutlineShoppingBag,
    HiOutlineChatAlt2,
    HiOutlinePhone,
    HiOutlineArrowRight,
    HiOutlineShieldCheck,
    HiOutlineBadgeCheck,
    HiOutlineTag,
    HiOutlineSupport,
} from "react-icons/hi";

import "./OrderYourWay.css";

const orderMethods = [
    {
        number: "01",
        title: "Pick Up",
        subtitle: "In Store",
        description:
            "Browse what you want online, place your order and collect it directly from the shop.",
        image: "/images/order/pickup-in-store.jpg",
        icon: HiOutlineShoppingBag,
        action: "View Shop",
        link: "/shop",
    },
    {
        number: "02",
        title: "Order on",
        subtitle: "WhatsApp",
        description:
            "Send the shop your drinks list on WhatsApp and speak directly with the team.",
        image: "/images/order/whatsapp-order.jpg",
        icon: HiOutlineChatAlt2,
        action: "Chat Now",
        link: "#",
    },
    {
        number: "03",
        title: "Call to",
        subtitle: "Order",
        description:
            "Prefer a conversation? Speak directly with the shop and place your order over the phone.",
        image: "/images/order/phone-order.jpg",
        icon: HiOutlinePhone,
        action: "Call Now",
        link: "tel:+2340000000000",
    },
];

const benefits = [
    {
        icon: HiOutlineShieldCheck,
        title: "Safe & Secure",
        text: "Your order and information are handled with care.",
    },
    {
        icon: HiOutlineBadgeCheck,
        title: "Quality Guaranteed",
        text: "Genuine products from trusted brands.",
    },
    {
        icon: HiOutlineTag,
        title: "Best Prices",
        text: "Competitive prices on your favourite drinks.",
    },
    {
        icon: HiOutlineSupport,
        title: "Customer Support",
        text: "We're here when you need us.",
    },
];

const OrderYourWay = () => {
    return (
        <section className="order-your-way">
            <div className="order-wrapper container">
                {/* INTRO */}
                <div className="order-intro">
                    <span className="section-kicker">
                        06 / ORDER YOUR WAY
                    </span>

                    <h2>
                        GET YOUR
                        <br />
                        DRINKS.
                        <br />
                        <em>YOUR WAY.</em>
                    </h2>

                    <div className="order-intro-line" />

                    <p>
                        Choose the most convenient way to order.
                        Browse online, visit the shop, message the
                        team or simply give them a call.
                    </p>

                    <div className="order-local-note">
                        <div className="order-local-icon">
                            <HiOutlineShoppingBag />
                        </div>

                        <div>
                            <span>SUPPORT LOCAL</span>

                            <p>
                                Shop local. Discover your favourites.
                                Support the businesses behind them.
                            </p>
                        </div>
                    </div>
                </div>

                {/* METHODS */}
                <div className="order-methods">
                    {orderMethods.map((method) => {
                        const Icon = method.icon;

                        return (
                            <article
                                className="order-method"
                                key={method.number}
                            >
                                <div className="order-method-number">
                                    {method.number}
                                </div>

                                <div className="order-method-image">
                                    <img
                                        src={method.image}
                                        alt={`${method.title} ${method.subtitle}`}
                                    />

                                    <div className="order-method-image-overlay" />
                                </div>

                                <div className="order-method-content">
                                    <div className="order-method-title">
                                        <Icon />

                                        <h3>
                                            {method.title}
                                            <br />
                                            <span>{method.subtitle}</span>
                                        </h3>
                                    </div>

                                    <p>{method.description}</p>

                                    {method.link.startsWith("tel:") ? (
                                        <a
                                            href={method.link}
                                            className="order-method-button"
                                        >
                                            {method.action}
                                            <HiOutlineArrowRight />
                                        </a>
                                    ) : method.link === "#" ? (
                                        <a
                                            href="#"
                                            className="order-method-button"
                                            onClick={(event) => event.preventDefault()}
                                        >
                                            {method.action}
                                            <HiOutlineArrowRight />
                                        </a>
                                    ) : (
                                        <Link
                                            to={method.link}
                                            className="order-method-button"
                                        >
                                            {method.action}
                                            <HiOutlineArrowRight />
                                        </Link>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>

            {/* OPTIONAL DELIVERY STRIP */}
            <div className="order-delivery container">
                <div>
                    <span className="order-delivery-label">
                        DELIVERY AVAILABLE*
                    </span>

                    <p>
                        Some shops may offer local delivery.
                        Availability depends on the individual store.
                    </p>
                </div>

                <span className="order-delivery-note">
                    *WHERE AVAILABLE
                </span>
            </div>

            {/* BENEFITS */}
            <div className="order-benefits container">
                {benefits.map((benefit) => {
                    const Icon = benefit.icon;

                    return (
                        <div
                            className="order-benefit"
                            key={benefit.title}
                        >
                            <Icon className="order-benefit-icon" />

                            <div>
                                <h3>{benefit.title}</h3>

                                <p>{benefit.text}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default OrderYourWay;