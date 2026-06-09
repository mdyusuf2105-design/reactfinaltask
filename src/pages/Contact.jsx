import { useRef, useState } from "react";

function Contact() {
  const nameRef = useRef();

  const [error, setError] = useState("");

  const submitForm = (e) => {
    e.preventDefault();

    if (nameRef.current.value.length < 3) {
      setError("Name must be at least 3 characters");
      return;
    }

    setError("");
    alert("Submitted Successfully");
  };

  return (
    <form
      className="contact-form"
      onSubmit={submitForm}
    >
      <h1>Contact</h1>

      <input
        ref={nameRef}
        placeholder="Name"
        className="contact-input"
      />

      {error && (
        <p className="error">{error}</p>
      )}

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default Contact;