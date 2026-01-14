/* import React from "react";

const Card = (props) => {
  console.log(props.user);

  const user = props.user;

  return (
    <div className="bg-white text-black inline-block p-6 text-center rounded-2xl">
      <img
        className="h-32 w-32 rounded-full mb-3"
        src={user.profilePhoto}
        alt="profilephoto"
      />
      <h1 className="text-2xl font-semibold mb-4 ">
        {user.name} 
      </h1>
      <h2 className="text-xl">
         city: {user.city} age:{user.age}
      </h2>
          <h2 className="text-xl">
        {user.profession}
      </h2>
      <button className=" mt-6 bg-emerald-700 text-white px-4 py-2 rounded font-medium">
        Add Friend
      </button>
    </div>
  );
};

export default Card;
 */

import React from "react";

const Card = (props) => {
  //   console.log(props.data);

  const user = props.data;

  return (
    <div className="bg-white text-black inline-block p-6 text-center rounded-2xl">
      <img
        className="h-90 w-170 rounded mb-3"
        src={user.download_url}
        alt="url"
      />
      <h1 className="text-2xl text-green-500 font-semibold mb-4 inline-block">
        {user.author}
      </h1>
    </div>
  );
};

export default Card;
