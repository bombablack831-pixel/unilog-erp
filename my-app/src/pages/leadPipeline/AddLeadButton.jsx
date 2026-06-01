import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/Button";
// Reusable input/select/textarea field
const inputClass =
  "w-full px-[14px] py-3 border border-gray-300 rounded-[14px] bg-white text-gray-900 font-inherit text-sm outline-none focus:border-[#4338ca] focus:ring-2 focus:ring-[#4338ca]/10 transition-[border-color,box-shadow] duration-200";

const FormField = ({ label, children, fullWidth = false }) => (
  <label className={`grid gap-2 ${fullWidth ? "col-span-2 max-[720px]:col-span-1" : ""}`}>
    <span className="text-sm font-semibold text-gray-900">{label}</span>
    {children}
  </label>
);

const AddLeadButton = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    doctorName: "",
    clinicName: "",
    phoneNumber: "",
    city: "",
    leadSource: "Field visit",
    referredBy: "",
    productInterest: "HydraFacial MD",
    assignTo: "Arjun Patel",
    initialStage: "New",
    initialNotes: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Lead submitted:", formData);
    alert("Lead created successfully!");
    navigate("/leads");
  };

  const handleCancel = () => {
    navigate("/leads");
  };

  return (
    <div className="bg-white border border-gray-200 rounded-[18px] p-5 shadow-[0_10px_28px_rgba(15,23,42,0.05)] grid gap-6 max-w-[1200px]">

      {/* Header */}
      <div className="flex items-center gap-4 pb-[14px] border-b border-gray-200">
        {/* <button
          type="button"
          onClick={() => navigate(-1)}
          className="border-none bg-[#5a3278] text-white px-[18px] py-[10px] rounded-full cursor-pointer text-sm font-semibold shadow-[0_8px_18px_rgba(83,56,202,0.18)] transition-[background,transform] duration-200 hover:bg-[#816393] hover:-translate-y-0.5"
        >
           Back
        </button> */}
        <Button className=" border border-gray-300 rounded-[5px] bg-[#5a3278] text-white" variant="primary" onClick={() => navigate(-1)}>Back</Button>
  
        <h1 className="m-0 text-[32px] font-bold text-gray-900">Add new lead</h1>
      </div>

      {/* Form */}
      <div className="px-1">
        <form onSubmit={handleSubmit} className="grid gap-7">

          {/* Lead Information Section */}
          <div className="grid gap-5">
            <h2 className="m-0 text-lg font-bold text-gray-900">Lead information</h2>

            {/* 2-column grid */}
            <div className="grid grid-cols-2 gap-5 max-[720px]:grid-cols-1">

              <FormField label="Doctor / contact name">
                <input
                  className={inputClass}
                  type="text"
                  name="doctorName"
                  placeholder="Dr. First Last"
                  value={formData.doctorName}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="Clinic / hospital name">
                <input
                  className={inputClass}
                  type="text"
                  name="clinicName"
                  placeholder="Clinic name"
                  value={formData.clinicName}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="Phone number">
                <input
                  className={inputClass}
                  type="tel"
                  name="phoneNumber"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="City / area">
                <input
                  className={inputClass}
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="Lead source">
                <select
                  className={inputClass}
                  name="leadSource"
                  value={formData.leadSource}
                  onChange={handleChange}
                >
                  <option>Field visit</option>
                  <option>WhatsApp</option>
                  <option>Referral</option>
                  <option>Website / form</option>
                  <option>Cold call</option>
                  <option>Exhibition / event</option>
                  <option>Other</option>
                </select>
              </FormField>

              <FormField label="Referred by (if referral)">
                <input
                  className={inputClass}
                  type="text"
                  name="referredBy"
                  placeholder="Customer name or lead name"
                  value={formData.referredBy}
                  onChange={handleChange}
                />
              </FormField>

              <FormField label="Product interest">
                <select
                  className={inputClass}
                  name="productInterest"
                  value={formData.productInterest}
                  onChange={handleChange}
                >
                  <option>HydraFacial MD</option>
                  <option>HIFU</option>
                  <option>CO2 Laser</option>
                  <option>Laser Hair Removal</option>
                  <option>Multiple products</option>
                  <option>Not specified</option>
                </select>
              </FormField>

              <FormField label="Assign to">
                <select
                  className={inputClass}
                  name="assignTo"
                  value={formData.assignTo}
                  onChange={handleChange}
                >
                  <option>Arjun Patel</option>
                  <option>Sneha Mehta</option>
                  <option>Rohit Shah</option>
                </select>
              </FormField>

              <FormField label="Initial stage">
                <select
                  className={inputClass}
                  name="initialStage"
                  value={formData.initialStage}
                  onChange={handleChange}
                >
                  <option>New</option>
                  <option>Contacted</option>
                </select>
              </FormField>

              {/* Full-width notes */}
              <FormField label="Initial notes" fullWidth>
                <textarea
                  className={`${inputClass} resize-y`}
                  name="initialNotes"
                  placeholder="First impression, context, any key info..."
                  value={formData.initialNotes}
                  onChange={handleChange}
                  rows={5}
                />
              </FormField>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 justify-end pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={handleCancel}
              className="border border-gray-300 bg-[#f8fafc] text-gray-900 px-[18px] py-[10px] rounded-full cursor-pointer text-sm font-semibold transition-all duration-200 hover:bg-[#f0f1f3]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="border-none bg-[#5a3278] text-white px-[18px] py-[10px] rounded-full cursor-pointer text-sm font-semibold shadow-[0_12px_24px_rgba(67,56,202,0.18)] transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5"
            >
              Create lead &amp; assign task ↗
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddLeadButton;
