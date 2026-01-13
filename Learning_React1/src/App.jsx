import React, { useState } from "react";

const App = () => {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    console.log(name, email);

    // console.log("submitted", e.target[0].value, e.target[1].value);

    // setName(e.target[0].value)
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 flex-col">
      <h1 className="mb-36 text-5xl Bold:">Your Security form</h1>
      <br />
      <br />

      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex-col flex gap-8"
      >
        {/* two way binding in form   yaha on change event ko taget krta aur uski vale jo bhi continuesly aa rhi h oo ata rhta h toh usi way me hm value use state me set kr rhe aur waps se input ki value de de rhe h, jisse loading and on submit data loose nhi hota */}
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
          }}
          className="px-4 py-3 border border-gray-300 rounded outline-none"
          type="text"
          placeholder="Enter your Name"
        />

        <input
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
          }}
          className="px-4 py-3 border border-gray-300 rounded outline-none"
          type="email"
          placeholder="Enter your Email"
        />

        <button
          type="submit"
          className="px-4 py-3 text-xl font-semibold bg-emerald-600 text-white rounded m-auto"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
