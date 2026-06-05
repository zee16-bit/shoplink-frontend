import React, { useState } from "react";

const Payment = () => {
  const [email, setemail] = useState();
  const [Price, setPrice] = useState();
  const handlePayment = async () => {
    console.log(Price);
    const res = await fetch("http://localhost:5000/api/payment/initialize", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        amount: Price,
      }),
    });
    const data = await res.json();
    if (data) {
      console.log(data);
      window.location.href = data.authorization_url;
      // console.log(data)
    }
    
  };
  return (
    <div>
      <input
        onChange={(e) => setemail(e.target.value)}
        name="email"
        type="text"
      />
      <input
        onChange={(e) => setPrice(e.target.value)}
        name="price"
        type="number"
      />
      <button onClick={handlePayment}>Handle payment</button>
    </div>
  );
};

export default Payment;
