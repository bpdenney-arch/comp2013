import type { ClothingProduct } from "../data/data";

export default function ItemCard({
  // creates the card for items
  name,
  image,
  fit,
  category,
  color,
  description,
  size,
  price,
  quantity,
}: ClothingProduct) {
  return (
    <div>
      <h1>{name}</h1>
      <img src={image}></img>
      <p>fit: {fit}</p>
      <p>catagory: {category}</p>
      <p>color: {color}</p>
      <p>description: {description}</p>
      <p>size: {size}</p>
      <p>price: ${price}.00</p>
      <p>stock: {quantity}</p>
    </div>
  );
}
