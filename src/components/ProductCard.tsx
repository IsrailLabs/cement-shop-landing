import type { Product } from "../types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.imageUrl}
          alt={product.title}
          loading="lazy"
        />

        {product.recommended && (
          <span className="recommended-tag">Recommended</span>
        )}

        <button className="wishlist-btn" aria-label="Add to wishlist">
          <i className="bi bi-heart" />
        </button>
      </div>

      <div className="product-info">
        <span className="product-brand">{product.brand}</span>

        <h3>{product.title}</h3>

        <p>{product.description}</p>

        <div className="product-rating">
          <i className="bi bi-star-fill" />
          {product.rating} ({product.reviewCount} reviews)
        </div>

        <div className="product-bottom">
          <div>
            <strong>
              {product.price.amount > 0
                ? `₹${product.price.amount.toLocaleString("en-IN")}`
                : "Price on request"}
            </strong>

            <small>
              {product.bagWeightKg
                ? `${product.bagWeightKg} kg / bag`
                : product.price.unit.replaceAll("_", " ")}
            </small>
          </div>

          <button disabled={!product.inStock}>
            {product.inStock ? "View Details" : "Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}