import React from "react";

const StepNavigation = ({ step, setStep, maxStep }) => {
  return (
    <div className="flex justify-between mt-6">
      <button
        onClick={() => setStep(step - 1)}
        disabled={step === 1}
        className={`px-4 py-2 rounded ${
          step === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 text-white"
        }`}
      >
        Previous
      </button>

      <button
        onClick={() => setStep(step + 1)}
        className={`px-4 py-2 rounded bg-blue-500 text-white`}
      >
        {step === maxStep ? "Submit" : "Next"}
      </button>
    </div>
  );
};

export default StepNavigation;
