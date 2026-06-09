import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="card">

      <img
        src={car.image}
        alt={car.name}
        className="car-image"
      />

      <h3>{car.name}</h3>

      <p>{car.brand}</p>

      <p>
        ₹{car.price.toLocaleString()}
      </p>

      <Link to={`/cars/${car.id}`}>
        View Details
      </Link>

    </div>
  );
}

export default CarCard;