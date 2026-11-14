import type { ItemContainerProps } from "./ThriftHappens";
import ItemCard from "./ItemCard";
export default function ItemContainer({
  // what data mebers of its interface it accepts
  itemList,
  addToCart,
  handleOnChange,
}: ItemContainerProps) {
  return (
    <div>
      {itemList.map(
        (
          item, // returns its information to create the list of products
        ) => (
          <div>
            <ItemCard key={item.id} {...item} />
            <form onSubmit={(e) => addToCart(e, item.id)}>
              <label htmlFor="quantity">Quantity: </label>
              <input
                className="input"
                type="number"
                name="quantity"
                id="quantity"
                min="0"
                max={item.quantity}
                step="1"
                onChange={(e) => handleOnChange(e)}
              />
              {item.quantity == 0 && <p>OUT OF STOCK</p>}
              {item.quantity > 0 && <button>Submit</button>}
            </form>
          </div>
        ),
      )}
    </div>
  );
}
