import React from "react";

const grandChild = (props) => {
//   console.log(name);
  return (
    <div>
      <h1 className="ml-6 py-6 text-6xl font-semibold italic text-green-300">Hello {props.name}</h1>
    </div>
  );
};

export default grandChild;
