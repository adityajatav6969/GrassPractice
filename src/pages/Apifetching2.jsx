import React, { useEffect, useState } from "react";

const Apifetching2 = () => {
  const [val, setVal] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")

      .then((res) => res.json())
      .then((data) => setVal(data));


  }, []);



  return (

    <div>

      {val.map((item) => (

        <div key={item.id}>

          <h2>{item.title}</h2>
          <p>{item.body}</p>
        </div>

      )
      )
      }
    </div>
  );
};

export default Apifetching2;