import React, { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import StepNavigation from "./components/StepNavigation";

const App = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const handleSubmit = () => {
    alert("Form submitted! Check console for data.");
    console.log("Form Data:", formData);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1 formData={formData} setFormData={setFormData} />;
      case 2:
        return <Step2 formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3 formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold text-center mb-6">Multi-Step Form</h1>
      {renderStep()}

      <StepNavigation
        step={step}
        setStep={(s) => {
          if (s > 3) handleSubmit();
          else setStep(s);
        }}
        maxStep={3}
      />
    </div>
  );
};

export default App;
