import React, { useState } from "react";
import Payment from "./pages/Payment";
import { Route, Routes } from "react-router-dom";
import SuccessPage from "./pages/SuccessPage";
// import PaymentPage from "./pages/PaymentPage";


const App = () => {

  return (
    <div>
      <Routes>
        <Route path="/paymentpage" element={<Payment/>}/>
        <Route path="/success" element={<SuccessPage/>}/>
      </Routes>
    </div>
  );
};

export default App;
