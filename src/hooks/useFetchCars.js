import { useState, useEffect } from "react";

const useFetchCars = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          name: item.name,
          brand: "BMW",
          price: 5000000 + item.id * 100000
        }));

        setCars(formatted);
      });
  }, []);

  return cars;
};

export default useFetchCars;