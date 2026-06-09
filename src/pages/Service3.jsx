import { useState } from "react";

function Service3() {
  const [name, setName] = useState("");

  const bookService = () => {
    alert(`Maintenance booked for ${name}`);
  };

  return (
    <div className="service-card">
      <h2>Car Maintenance</h2>

      <input
        type="text"
        placeholder="Vehicle Number"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={bookService}>
        Book Service
      </button>
    </div>
  );
}

export default Service3;