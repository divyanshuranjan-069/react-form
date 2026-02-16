import { useState } from "react";

function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleKeyUp = () => {
    console.log("Current Message:", formData.message);
  };

  const handleSubmit = () => {
    alert(
      `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br /><br />

      <textarea
        name="message"
        placeholder="Enter Message"
        value={formData.message}
        onChange={handleChange}
        onKeyUp={handleKeyUp}
      />

      <br /><br />

      <button onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
}

export default ContactForm;
