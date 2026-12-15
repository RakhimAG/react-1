import "./ProductCard.css";
 
const formatPrice = new Intl.NumberFormat("az-AZ", {
  style: "currency",
  currency: "AZN",
});
 
export default function ProductCard({ product, onAddToCart }) {
  const { name, imageUrl, price, inStock = true } = product;
 
  return (
<article className="product-card">
<img
        className="product-card__image"
        src={imageUrl}
        alt={name}
        loading="lazy"
      />
 
      <div className="product-card__body">
<h3 className="product-card__title">{name}</h3>
<p className="product-card__price">{formatPrice.format(price)}</p>
 
        <button
          className="product-card__button"
          type="button"
          disabled={!inStock}
          onClick={() => onAddToCart(product)}
>
          {inStock ? "В корзину" : "Нет в наличии"}
</button>
</div>
</article>
  );
}