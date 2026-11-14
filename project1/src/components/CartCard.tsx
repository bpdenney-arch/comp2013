import type { CartCardProps } from "./ThriftHappens";

export default function ItemCard({
  // makes the cart cards.
  name,
  image,
  price,
  itemQuantity,
  total,
}: CartCardProps) {
  return (
    <div>
      <h1>{name}</h1>
      <img src={image}></img>
      <p>price: ${price}</p>
      <p>stock: {itemQuantity}</p>
      <p>line total: ${total}.00</p>
    </div>
  );
}
