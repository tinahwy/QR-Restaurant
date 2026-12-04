function DishCard({ item, addItemToCart }) {
  return (
    <article className="dish-card">
      <div className="dish-info">
        <img className="dish-image" src={item.img} alt={item.name} />
        <p>
          <b>{item.name}</b>
        </p>
        <p>{item.description}</p>
        <strong>€{item.price.toFixed(2)}</strong>

        <button className="add-to-cart" onClick={() => addItemToCart(item)}
         >
           Add to cart
       </button>

      </div>
    </article>
  );
}

export default DishCard;