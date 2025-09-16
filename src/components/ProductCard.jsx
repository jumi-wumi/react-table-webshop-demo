// Importerar React-biblioteket
import React from "react";

/**
 * ProductCard-komponenten visar en produkt med namn, pris och en knapp.
 * Props:
 *  - name: produktens namn
 *  - price: produktens pris
 *  - onAddToCart: callback-funktion när användaren klickar på knappen
 */
const ProductCard = ({ name, price, onAddToCart }) => {
  // Returnerar JSX för produktkortet
  return (
    // Wrapper div för produktkortet med styling
    <div
      style={{
        border: "1px solid #ccc", // Lätt grå kant
        borderRadius: "8px",       // Rundade hörn
        padding: "16px",           // Inre padding
        width: "200px",            // Bredd på kortet
      }}
    >
      {/* Produktnamn */}
      <h3>{name}</h3>

      {/* Produktpris */}
      <p>Price: ${price}</p>

      {/* Knapp som kör callback-funktionen onAddToCart */}
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
