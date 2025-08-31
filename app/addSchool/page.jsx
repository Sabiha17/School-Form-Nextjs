"use client";
import { useForm } from "react-hook-form";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    const formData = new FormData();
    for (let key in data) {
      if (key !== "image") formData.append(key, data[key]);
    }
    formData.append("image", data.image[0]);

    const res = await fetch("/api/schools", {
      method: "POST",
      body: formData,
    });

    const result = await res.json();

    if (res.ok && result.success) {
      alert("School added successfully!");
      reset();
    } else {
      alert("Error: " + (result.error || "Unable to save"));
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add School</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("name", { required: true })} placeholder="School Name" className="border p-2 w-full" />
        {errors.name && <p className="text-red-500">Name is required</p>}

        <input {...register("address", { required: true })} placeholder="Address" className="border p-2 w-full" />
        {errors.address && <p className="text-red-500">Address is required</p>}

        <input {...register("city", { required: true })} placeholder="City" className="border p-2 w-full" />
        {errors.city && <p className="text-red-500">City is required</p>}

        <input {...register("state", { required: true })} placeholder="State" className="border p-2 w-full" />
        {errors.state && <p className="text-red-500">State is required</p>}

        <input {...register("contact", { required: true })} placeholder="Contact" className="border p-2 w-full" />
        {errors.contact && <p className="text-red-500">Contact is required</p>}

        <input type="email" {...register("email_id", { required: true })} placeholder="Email" className="border p-2 w-full" />
        {errors.email_id && <p className="text-red-500">Valid Email is required</p>}

        <input type="file" {...register("image", { required: true })} className="border p-2 w-full" />
        {errors.image && <p className="text-red-500">Image is required</p>}

        <button className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
}
