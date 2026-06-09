import { useState } from "react";

function Service2() {
  const [amount, setAmount] = useState("");
  const [emi, setEmi] = useState(null);

  const calculateEMI = () => {
    setEmi(Math.floor(amount / 60));
  };

  return (
    <div className="service-card">
      <h2>Car Finance</h2>

      <input
        type="number"
        placeholder="Loan Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={calculateEMI}>
        Calculate EMI
      </button>

      {emi && (
        <h3>Monthly EMI: ₹{emi}</h3>
      )}
    </div>
  );
}

export default Service2;