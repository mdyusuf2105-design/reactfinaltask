import { Link, Outlet } from "react-router-dom";

function Services() {
  return (
    <div className="page">
      <h1>Our Services</h1>

      <div className="service-links">
        <Link to="service1">Car Loan EMI</Link>
        <Link to="service2">Car Insurance</Link>
        <Link to="service3">Maintenance</Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Services;