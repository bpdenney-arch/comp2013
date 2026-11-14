import type { CartContainerProps } from "./ThriftHappens";
import CartCard from "./CartCard";
export default function CartContainer({
  itemList,
  Total,
  handleDeleteCartItem,
  handleClearCart,
}: CartContainerProps) {
  return (
    <div>
      {itemList.map((item) => (
        <div>
          <div>
            <CartCard key={item.id} {...item} />
            <button
              onClick={
                () =>
                  handleDeleteCartItem(
                    item.id,
                  ) /*passes the function to delete an item*/
              }
            >
              Delete item
            </button>
          </div>
        </div>
      ))}
      <p>total: ${Total()}.00</p>
      <button
        onClick={
          () => handleClearCart() /*passes the function to delete all items*/
        }
      >
        Clear cart
      </button>
    </div>
  );
}
