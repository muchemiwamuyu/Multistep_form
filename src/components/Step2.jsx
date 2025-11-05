import React from "react";

const Step2 = ({ formData, setFormData }) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
      </div>
      <div>
        <label className="block font-medium">Phone</label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
          className="w-full p-2 border rounded"
        />
      </div>
    </div>
  );
};

export default Step2;
