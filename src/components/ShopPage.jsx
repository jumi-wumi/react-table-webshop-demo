import { useState } from "react";
import Table from "./Table";
import ProductCard from "./ProductCard";

const ShopPage = () => {
  // state för cart
  const [cart, setCart] = useState([]);

  // array med produkter
  const products = [
    { name: "Headphones", price: 2000, category: "electronics" },
    { name: "Book", price: 300, category: "entertainment" },
    { name: "500 rats", price: 5000, category: "rats" },
  ];

  // array för vilka columns som ska visas i vilken ordning. Kan lägga till kolumner sen för de ska mappas ut.
  const columns = ["name", "price", "category"];

  // funktion för att lägga till produkter i cart
  const handleAddToCart = (product) => {
    // uppdaterar cart genom att göra en ny array med gamla plus den nya (JS spread operator)
    setCart([...cart, product]);
  };

  return (
    <div>
      <h1>Min Fattiga Webshop</h1>

      <h2>Produkter</h2>
      {/* Table-komponent som ska ta columns och data som props  */}
      <Table columns={columns} data={products} />

      {/* wrapper div för korten  */}
      <div style={{ display: "flex" }}>
        {/* Loopar igenom alla produkter med map */}
        {/* paranterser efter arrow så det värdet returneras automatiskt (implicit return)  */}
        {products.map((product, index) => (
          // Renderar ett ProductCard för varje produkt
          <ProductCard
            key={index} // Unikt key-prop för Reacts diff-algoritm
            name={product.name} // Skickar produktens namn som prop
            price={product.price} // Skickar produktens pris som prop
            onAddToCart={() => handleAddToCart(product)} // Skickar callback-funktion som prop
          />
        ))}
      </div>

      <h2>Kundvagn</h2>
      {/* rendera ut innehåll i cart  */}
      <ul>
        {/* loopa genom cart-array  */}
        {cart.map((item, index) => (
            // rendera ut varje cart-item som li 
            <li key={index}>
                {item.name} {item.price}SEK
            </li>
        ))}
      </ul>
    </div>
  );
};

export default ShopPage;
