import React, { createContext } from "react";

export const DataContext = createContext();

const UserContext = ({ children }) => {


  const username = "Akhilesh Soni";
  const age = 56;

  return (
    <DataContext.Provider value={{ username, age }}>
      {children}
    </DataContext.Provider>
  );
};

export default UserContext;
