import { useEffect, useState } from "react";
import API from "./APIService";
import Card from "./components/Card";

//============= API Call On button Click ===========
/* 
const App = () => {
  const [data, setData] = useState([]);

  const pictureData = async () => {
    // const data = await API.get("/v2/list");
    const data = await API.get("/v2/list?page=2&limit=2");
    // console.log(data.data);
    setData(data.data);
  };


  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      <button
        className="bg-amber-900 inline-block mt-16 p-0.5"
        onClick={pictureData}
      >
        Click Me
      </button>

      {data.map((proccesed) => (
        <Card key={proccesed.id} data={proccesed} />
      ))}
    </div>
  );
};

export default App;
 */

//  use Effect on refresh API Call

const App = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await API.get("/v2/list?page=2&limit=30");
      setData(res.data);
    };
    fetchData();
  }, []);

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map((proccesed) => (
        <Card key={proccesed.id} data={proccesed} />
      ))}
    </div>
  );
};

export default App;
