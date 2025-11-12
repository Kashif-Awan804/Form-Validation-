// src/components/SaylaniForm.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// ✅ Zod Schema with proper email validation
const formSchema = z.object({
  fullName: z.string().min(3, "Full Name must be at least 3 characters"),
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address")
    .refine(val => val !== "a@gmail.com", { message: "This email is not allowed" }),
  phone: z.string().min(7, "Invalid phone number"),
  country: z.string().nonempty("Country is required"),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, "Invalid amount").optional().or(z.literal("")),
  message: z.string().max(1000, "Max length 1000 chars").optional(),
  agree: z.literal(true, {
    errorMap: () => ({ message: "You must agree to continue" }),
  }),
});

export default function SaylaniForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(formSchema),
    mode: "onBlur", // triggers validation on blur for instant feedback
  });

  const [successMsg, setSuccessMsg] = useState("");

  const onSubmit = (data) => {
    setSuccessMsg("Form submitted successfully!");
    console.log("FORM DATA:", data);
    reset();
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-md shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Donation / Application Form</h2>

      {successMsg && (
        <div className="bg-green-50 border border-green-200 text-green-700 p-3 mb-4 rounded">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            {...register("fullName")}
            className="w-full border px-3 py-2 rounded"
            placeholder="Your full name"
          />
          {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            {...register("email")}
            className="w-full border px-3 py-2 rounded"
            placeholder="you@example.com"
            type="email"
          />
          {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input
            {...register("phone")}
            className="w-full border px-3 py-2 rounded"
            placeholder="+92..."
            type="tel"
          />
          {errors.phone && <p className="text-red-600 text-sm mt-1">{errors.phone.message}</p>}
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium mb-1">Country</label>
          <select
            {...register("country")}
            className="w-full border px-3 py-2 rounded"
            defaultValue=""
          >
            <option value="" disabled>Choose your country</option>
            <option value="Pakistan">Pakistan</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="Other">Other</option>
          </select>
          {errors.country && <p className="text-red-600 text-sm mt-1">{errors.country.message}</p>}
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium mb-1">Amount (if donation)</label>
          <input
            {...register("amount")}
            className="w-full border px-3 py-2 rounded"
            placeholder="e.g. 5000"
            type="text"
          />
          {errors.amount && <p className="text-red-600 text-sm mt-1">{errors.amount.message}</p>}
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium mb-1">Message / Notes</label>
          <textarea
            {...register("message")}
            className="w-full border px-3 py-2 rounded"
            rows="4"
            placeholder="Any additional info..."
          />
          {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
        </div>

        {/* Terms */}
        <div className="flex items-center space-x-2">
          <input {...register("agree")} type="checkbox" id="agree" />
          <label htmlFor="agree" className="text-sm">I confirm that information is correct</label>
        </div>
        {errors.agree && <p className="text-red-600 text-sm mt-1">{errors.agree.message}</p>}

        {/* Submit */}
        <div>
          <button
            type="submit"
            className="w-full py-2 rounded text-white bg-blue-600 hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
