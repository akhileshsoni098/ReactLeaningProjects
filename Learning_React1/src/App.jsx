/* import React from "react";
import Card from "./components/Card";
import ListofUserNames from "./components/ListofUserNames";

const array = [
  {
    id: 1,
    name: "Akhil Soni",
    city: "Jaipur",
    age: 27,
    profession: "Frontend Developer",
    profilePhoto: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Riya Sharma",
    city: "Delhi",
    age: 25,
    profession: "UI/UX Designer",
    profilePhoto: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Mohit Verma",
    city: "Bangalore",
    age: 29,
    profession: "Full Stack Developer",
    profilePhoto: "https://randomuser.me/api/portraits/men/65.jpg",
  },
  {
    id: 4,
    name: "Neha Patel",
    city: "Ahmedabad",
    age: 26,
    profession: "Product Manager",
    profilePhoto: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    id: 5,
    name: "Arjun Mehta",
    city: "Mumbai",
    age: 31,
    profession: "AI Engineer",
    profilePhoto: "https://randomuser.me/api/portraits/men/18.jpg",
  },
];

const App = () => {
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {array.map((user) => (
        <Card key={user.id} user={user} />
      ))}
    </div>
  );
};

export default App;
 */

// above code is also related with props passing now trying drilling

import React from "react";
import Parent from "./components/Parent";

const App = () => {
  const name = "Akhilesh";
  return (
    <div>
      <Parent name={name} />
    </div>
  );
};

export default App;
