import React, { createContext } from "react";

export const OrderDataContext = createContext();

const OrderContext = ({ children }) => {
  const orders = ["Order-1", "Order-2"];

  return (
    <OrderDataContext.Provider value={{ orders }}>
      {children}
    </OrderDataContext.Provider>
  );
};

export default OrderContext;
