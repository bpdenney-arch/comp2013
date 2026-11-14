import type { Navbar } from "./ThriftHappens";

export default function NavBar({ changeNav }: Navbar) {
  // buttons that run a function that change the state of nav to its string
  return (
    <div>
      <button onClick={() => changeNav("home")}>Home</button>
      <button onClick={() => changeNav("items")}>Items</button>
      <button onClick={() => changeNav("cart")}>Cart</button>
    </div>
  );
}
