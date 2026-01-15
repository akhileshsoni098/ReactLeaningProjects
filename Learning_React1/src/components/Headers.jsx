import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { DataContext } from "../context/userContext";
import { OrderDataContext } from "../context/OrderContext";

const Headers = () => {
  const getDataContext = useContext(DataContext);

  const getOrder = useContext(OrderDataContext);

  console.log(getOrder);

  //   console.log(getDataContext);

  return (
    <div>
      <h1>{getDataContext.username}</h1>
      <br />
      <h1>{getDataContext.age}</h1>
      <br />

      {getOrder.orders.map((order, index) => {
        return (
          <h1 key={index}>
            Order1:
            {order}
          </h1>
        );
      })}

      <h1>This is the end </h1>
    </div>
  );
};

export default Headers;
