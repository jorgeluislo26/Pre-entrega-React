import React from "react";
import Carrito from "../components/Carrito";

function CarritoPage({ carrito }) {
  return (
    <div>
      <h2>Tu carrito</h2>
      <Carrito carrito={carrito} />
    </div>
  );
}

export default CarritoPage;