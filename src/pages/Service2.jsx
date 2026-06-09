import { useState } from "react";

function Service1() {
  const [carValue, setCarValue] = useState("");
  const [premium, setPremium] = useState(null);

  const calculateInsurance = () => {
    setPremium(Math.floor(carValue * 0.03));
  };

  return (
    <div className="service-card">
      <h2>Car Insurance</h2>

      <input
        type="number"
        placeholder="Car Value"
        value={carValue}
        onChange={(e) => setCarValue(e.target.value)}
      />

      <button onClick={calculateInsurance}>
        Calculate Premium
      </button>

      {premium && (
        <h3>Estimated Premium: ₹{premium}</h3>
      )}
    </div>
  );
}

export default Service1;