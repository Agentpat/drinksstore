import { Link } from "react-router-dom";
import { HiOutlineShoppingBag } from "react-icons/hi";

import formatCurrency from "../../utils/formatCurrency";

import "./ProductCard.css";

const ProductCard = ({ product, index }) => {
    return (
        <article className="product-card">
            <Link
                to={`/product/${product.slug}`}
                className="product-image-wrapper"
            >
                <div className="product-index">
                    {String(index + 1).padStart(2, "0")}
                </div>

                {product.bestseller && (
                    <span className="product-badge">
                        Bestseller
                    </span>
                )}

                <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="product-image"
                />

                <div className="product-image-action">
                    View Product
                    <span>↗</span>
                </div>
            </Link>

            <div className="product-information">
                <div className="product-meta">
                    <span>{product.brand?.name}</span>

                    <span>{product.volume}</span>
                </div>

                <Link
                    to={`/product/${product.slug}`}
                    className="product-name"
                >
                    {product.name}
                </Link>

                <div className="product-bottom">
                    <span className="product-price">
                        {formatCurrency(product.price)}
                    </span>

                    <button
                        type="button"
                        className="product-cart-button"
                        aria-label={`Add ${product.name} to cart`}
                    >
                        <HiOutlineShoppingBag />
                    </button>
                </div>
            </div>
        </article>
    );
};

export default ProductCard;