import React from "react";
import AuthForm from "./AuthForm";

function App() {
  const handleSubmit = (data, type) => {
    console.log("Type:", type);
    console.log("Form Data:", data);
  };

  const handleCancel = () => {
    alert("Action Cancelled");
  };

  return (
    <div className="container mt-5">
      <AuthForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}

export default App;
