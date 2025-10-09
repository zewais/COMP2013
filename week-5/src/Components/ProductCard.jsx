import { useState } from "react";
import data from "../data/data";
const testProduct = data[0];

export default function ProductCard({
  product = testProduct.product,
  priceOptions = testProduct.priceOptions,
  img = testProduct.img,
  quantity = testProduct.quantity,
}) {
  const [productQuantity, setProductQuantity] = useState({
    quantity,
    priceOptions: priceOptions[0],
  });

  return (
    <div className="ProductCard">
      {/* Image */}
      <img src={img} alt="" height="100px" />
      {/* Product Name */}
      <h3>{product}</h3>
      {/* Quantity */}
      <p>Quantity: {productQuantity.quantity}</p>
      {/* Price dropdown menu */}
      <p>
        Price:{" "}
        <select
          value={productQuantity.priceOptions}
          onChange={(e) =>
            setProductQuantity((prevQuantity) => {
              return {
                ...prevQuantity,
                priceOptions: parseFloat(e.target.value),
              };
            })
          }
        >
          {/* Create option for the dropdown menu using map */}
          {priceOptions.map((price, index) => (
            <option key={index} value={price}>
              {price.toFixed(2)}
            </option>
          ))}
        </select>
      </p>
      {/* Display the total price */}
      <p>
        Total price: $
        {(productQuantity.quantity * productQuantity.priceOptions).toFixed(2)}
      </p>
      <button
        onClick={() =>
          setProductQuantity((prevQuantity) => {
            return { ...prevQuantity, quantity: prevQuantity.quantity + 1 };
          })
        }
      >
        Add
      </button>
      <button
        onClick={() =>
          setProductQuantity((prevQuantity) => {
            return {
              ...prevQuantity,
              quantity:
                prevQuantity.quantity > 0 ? prevQuantity.quantity - 1 : 0,
            };
          })
        }
      >
        Remove
      </button>
    </div>
  );
}
