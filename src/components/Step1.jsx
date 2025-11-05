import React from "react";

const Step1 = ({ formData, setFormData }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium">First Name</label>
        <input
          type="text"
          value={formData.firstName}
          onChange={(e) =>
            setFormData({ ...formData, firstName: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block font-medium">Last Name</label>
        <input
          type="text"
          value={formData.lastName}
          onChange={(e) =>
            setFormData({ ...formData, lastName: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
      </div>
    </div>
  );
};

export default Step1;
