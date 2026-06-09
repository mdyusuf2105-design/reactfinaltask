import { useParams } from "react-router-dom";

function CarDetails() {
  const { id } = useParams();

  return (
    <div className="page">
      <h1>Car Details</h1>
      <h2>Car ID : {id}</h2>
    </div>
  );
}

export default CarDetails;