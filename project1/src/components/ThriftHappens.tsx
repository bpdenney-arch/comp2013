import type { ClothingProduct } from "../data/data"; // take need types and objects
import { products } from "../data/data";
import CartContainer from "./CartContainer";
import ItemContainer from "./ItemContainer";
import NavBar from "./NavBar";
import { useState, type SubmitEvent, type ChangeEvent } from "react";
export interface ItemContainerProps {
  // interfaces to pass function and data to the components
  itemList: ClothingProduct[];
  addToCart: (e: SubmitEvent<HTMLFormElement>, id: number) => void;
  handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
}
export interface Navbar {
  changeNav: (value: string) => void;
}
export interface CartCardProps {
  id: number;
  name: string;
  image: string;
  price: number;
  itemQuantity: number;
  total: number;
}
export interface CartContainerProps {
  itemList: CartCardProps[];
  Total: () => number;
  handleDeleteCartItem: (id: number) => void;
  handleClearCart: () => void;
}
export default function ThriftHappens() {
  //use state set up.
  const [value, setValue] = useState<number>(0); // saves the value in the number input in item card.
  const [items, setItems] = useState<ClothingProduct[]>(products);
  const [cart, setCart] = useState<CartCardProps[]>([]);
  const [nav, setNav] = useState<string>("home");
  const changeNav = (value: string) => {
    setNav(value);
  };
  const handleDeleteCartItem = (id: number) => {
    // checks id and returns the stock, then deletes its place in cart.
    setItems(
      items.map((item) =>
        item.id == id
          ? {
              ...item,
              quantity: item.quantity + item.itemQuantity,
              itemQuantity: 0,
            }
          : item,
      ),
    );
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };
  const handleClearCart = () => {
    // same as prior just on a mass scale
    setItems(
      items.map((item) => {
        return {
          ...item,
          quantity: item.quantity + item.itemQuantity,
          itemQuantity: 0,
        };
      }),
    );
    setCart([]);
  };
  const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
    // whenever the input is changed it updates the value
    setValue(() => Number(e.target.value));
  };
  const addToCart = (e: SubmitEvent<HTMLFormElement>, id: number) => {
    e.preventDefault();
    setItems((prevItems) =>
      prevItems.map(
        (
          item, //take stock from origin
        ) =>
          item.id == id
            ? {
                ...item,
                quantity: item.quantity - value,
                itemQuantity: item.itemQuantity + value,
              }
            : item,
      ),
    );
    const existingId = cart.find((item) => item.id === id); // used to check if the id is already in cart.
    const currentItem = items.find((item) => item.id === id);
    if (existingId) {
      // Update existing cart item
      setCart(
        // if cart exists increase quantity.
        cart.map((item) =>
          item.id == id
            ? { ...item, itemQuantity: item.itemQuantity + value }
            : item,
        ),
      );
    } else {
      setCart((prevCart) => [
        // make a new entry in cart.
        ...prevCart,
        {
          id: currentItem.id,
          name: currentItem.name,
          image: currentItem.image,
          price: currentItem.price,
          itemQuantity: value,
          total: currentItem.price * value,
        },
      ]);
    }
  };
  const Total = () => {
    // the math for how ot gets the grand total
    let total = 0;
    cart.map((cart) => {
      total += cart.total;
    });
    return total;
  };
  if (nav == "home") {
    // debending the the string of nav, it will go to the correct page.
    return (
      <div>
        <NavBar changeNav={changeNav} />
        <img src="src/assets/images/logo.png" width="100%"></img>
      </div>
    );
  } else if (nav == "items") {
    return (
      <div>
        <div>
          <NavBar changeNav={changeNav} />
        </div>
        <div>
          <ItemContainer
            itemList={items /* pass data and fucntio to the prop*/}
            addToCart={addToCart}
            handleOnChange={handleOnChange}
          />
          <p></p>
        </div>
      </div>
    );
  } else {
    return (
      <div>
        <div>
          <NavBar changeNav={changeNav} />
        </div>
        <div>
          {cart.length == 0 && <p>cart is empty.</p>}
          {cart.length > 0 && (
            <CartContainer
              itemList={cart}
              Total={Total}
              handleDeleteCartItem={handleDeleteCartItem}
              handleClearCart={handleClearCart}
            />
          )}
        </div>
      </div>
    );
  }
}
