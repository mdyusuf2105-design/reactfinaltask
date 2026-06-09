import CarCard from "../components/CarCard";
import SearchBar from "../components/SearchBar";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import carData from "../data/CarData";


function Cars() {
  const cars = carData;

  const [search, setSearch] = useState("");

  const [params, setParams] =
    useSearchParams();

  const filtered = cars.filter((car) =>
    car.name
      .toLowerCase()
      .includes(search.toLowerCase())
  );


  return (
    <div className="container">

      <SearchBar
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);

          setParams({
            search: e.target.value
          });
        }}
      />

      <div className="grid">
        {filtered.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
}

export default Cars;