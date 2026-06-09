import { useEffect, useState } from "react";
import CarCard from "../components/CarCard";
import { useNavigate } from "react-router-dom";

function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

useEffect(() => {
    fetch("https://dummyjson.com/products/category/vehicle")
    .then((res) => res.json())
    .then((data) => {
      const carsData = data.products.map((item) => ({
        id: item.id,
        name: item.title,
        brand: item.brand,
        price: item.price * 100000,
        image: item.thumbnail,
      }));

      setCars(carsData);
      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setLoading(false);
    });
}, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Test Drive Booked Successfully!");
  };

  return (
    <div>

      {/* HERO SECTION */}

      <section className="hero">
        <div className="hero-content">
          <h1>Drive Your Dream Car Today</h1>

          <p>
            Discover luxury, performance and
            innovation in one place.
          </p>

          <button onClick={() => navigate("/cars")}>
            Explore Cars
          </button>
        </div>
      </section>

      {/* STATS */}

      <section className="stats">
        <div>
          <h2>500+</h2>
          <p>Cars Sold</p>
        </div>

        <div>
          <h2>50+</h2>
          <p>Brands</p>
        </div>

        <div>
          <h2>1000+</h2>
          <p>Happy Customers</p>
        </div>
      </section>

      {/* EXPLORE CARS */}

      <section className="explore">
        <h2>Explore Cars</h2>

        {loading ? (
          <h3>Loading Cars...</h3>
        ) : (
          <div className="grid">
            {cars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
              />
            ))}
          </div>
        )}
      </section>

      {/* TEST DRIVE */}

      <section className="test-drive">

        <h2>Book Test Drive</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            placeholder="Email"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
          />

          <select style={{width:"100%", height:"40px"}} required>
            <option value="">
              Select Car
            </option>
            <option>BMW M5 CS</option>
            <option>Audi A6</option>
            <option>Mercedes AMG</option>
          </select>

          <button type="submit">
            Book Now
          </button>
        </form>
      </section>

    </div>
  );
}

export default Home;