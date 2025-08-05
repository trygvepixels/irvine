"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { useState } from "react";
import { useContactForm } from "@/app/hooks/useContactForm"; // adjust the path as needed
import { useRouter } from "next/navigation";

export default function ContactFormWithVisual() {
  const { sendMessage, loading, success, error } = useContactForm();
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    agreed: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.agreed) {
      alert("Please agree to the Terms of Use and Privacy Policy.");
      return;
    }

    await sendMessage(form);
    if (success) {
      router.push("/thankyou");
    } else {
      alert("Error sending message. Please try again.");
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Left Block */}
      <div className="flex flex-col justify-between">
        <div className="bg-lime-200 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1578357078586-491adf1aa5ba?q=80&w=928"
            alt="Collaboration"
            width={600}
            height={100}
            className="w-full md:block hidden h-80 object-cover"
          />
        </div>
        <div className="mt-6 flex justify-between items-center bg-white p-4 rounded-xl border shadow-sm">
          <div>
            <h4 className="text-sm text-gray-500">
              Partnerships and Collaborations
            </h4>
            <p className="text-gray-900 font-medium">SALES@IHGFFE.COM</p>
          </div>
          <FiArrowUpRight className="text-black text-lg" />
        </div>
      </div>

      {/* Right Form */}
      <form
        className="bg-white p-6 rounded-xl border shadow-sm space-y-5"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Enter First Name"
              className="mt-1 w-full border rounded-md px-4 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Enter Last Name"
              className="mt-1 w-full border rounded-md px-4 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your Email"
              className="mt-1 w-full border rounded-md px-4 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Phone</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter Phone Number"
              className="mt-1 w-full border rounded-md px-4 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Enter your Message"
            rows="4"
            className="mt-1 w-full border rounded-md px-4 py-2 text-sm resize-none"
          />
        </div>

        <div className="md:fle x items-center justify-between mt-4">
          <label className="flex items-center text-sm text-gray-700 md:mb-4 mb-0">
            <input
              type="checkbox"
              name="agreed"
              checked={form.agreed}
              onChange={handleChange}
              className="mr-2 "
            />
            I agree with Terms of Use and Privacy Policy
          </label>
          <button
            type="submit"
            disabled={loading}
            className="bg-[#FF9D31]  hover:bg-[#e8891d] mt-4 md:mt-0 text-white text-sm px-5 py-2 w-full  rounded-full transition"
          >
            {loading ? "Sending..." : "Send your Message"}
          </button>
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
      </form>
    </section>
  );
}
