import { useState } from "react";
import API from "../services/api";

type Props = {
  fetchLeads: () => void;
};

function LeadForm({ fetchLeads }: Props) {
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    city: "",
    property_type: "Residential",
    system_size: "",
    source: "Website",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    // PHONE VALIDATION
    if (formData.phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    try {
      await API.post("/leads", formData);

      alert("Lead Added Successfully");

      fetchLeads();

      setFormData({
        full_name: "",
        phone: "",
        email: "",
        city: "",
        property_type: "Residential",
        system_size: "",
        source: "Website",
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded shadow"
    >
      <h2 className="text-2xl font-bold mb-4">
        Add New Lead
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          value={formData.full_name}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <select
          name="property_type"
          value={formData.property_type}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option>Residential</option>
          <option>Commercial</option>
          <option>Industrial</option>
        </select>

        <input
          type="number"
          name="system_size"
          placeholder="System Size (kW)"
          value={formData.system_size}
          onChange={handleChange}
          className="border p-3 rounded"
           required
        />

        <select
          name="source"
          value={formData.source}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option>Website</option>
          <option>Referral</option>
          <option>Walk-in</option>
          <option>Social Media</option>
        </select>

      </div>

      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded mt-6 hover:bg-blue-700"
      >
        Add Lead
      </button>
    </form>
  );
}

export default LeadForm;