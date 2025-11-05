import React from "react";

const Step3 = ({ formData }) => {
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold mb-2">Review Your Details</h2>
      <p>
        <strong>Name:</strong> {formData.firstName} {formData.lastName}
      </p>
      <p>
        <strong>Email:</strong> {formData.email}
      </p>
      <p>
        <strong>Phone:</strong> {formData.phone}
      </p>
    </div>
  );
};

export default Step3;
