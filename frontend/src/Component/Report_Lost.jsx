
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ReportLost() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    dateLost: "",
    location: "",
    description: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen bg-blue-50/50">

      {/* Hero Section */}
      <section className="bg-blue-700 px-5 py-12 text-white sm:py-16">
        <div className="mx-auto max-w-4xl text-center">

          <span className="rounded-full border border-blue-300/40 bg-blue-600 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-100">
            Campus Lost & Found
          </span>

          <h1 className="mt-6 text-3xl font-bold sm:text-5xl">
            Report a Lost Item
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
            Lost something on campus? Don't worry.
            Share the details and let your campus community
            help you find it.
          </p>

        </div>
      </section>

      {/* Form Section */}
      <section className="px-4 py-12 sm:py-16">

        <div className="mx-auto max-w-3xl">

          {/* Form Card */}
          <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-xl shadow-blue-900/5">

            {/* Card Header */}
            <div className="border-b border-slate-100 px-6 py-6 sm:px-9">

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-700">
                  +
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-950">
                    Item Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Fill in the details of your missing item.
                  </p>
                </div>
              </div>

            </div>

            {/* Form Body */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 p-6 sm:p-9"
            >

              {/* Item Name & Category */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Item Name <span className="text-blue-600">*</span>
                  </label>

                  <input
                    type="text"
                    name="itemName"
                    value={formData.itemName}
                    onChange={handleChange}
                    placeholder="e.g. Black Wallet"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Category <span className="text-blue-600">*</span>
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Wallet">Wallet</option>
                    <option value="Books">Books</option>
                    <option value="ID Card">ID Card</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Bags">Bags</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              {/* Date & Location */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Date Lost <span className="text-blue-600">*</span>
                  </label>

                  <input
                    type="date"
                    name="dateLost"
                    value={formData.dateLost}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-800">
                    Location Lost <span className="text-blue-600">*</span>
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="e.g. Library, Block A"
                    required
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                  />
                </div>

              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Item Description <span className="text-blue-600">*</span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  required
                  placeholder="Describe your item, its color, brand, identification marks..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Upload Item Image
                </label>

                <div className="rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-6 text-center transition hover:border-blue-500">

                  <div className="mb-3 text-3xl text-blue-600">
                    ↑
                  </div>

                  <p className="mb-2 text-sm font-semibold text-slate-800">
                    Choose an image of your lost item
                  </p>

                  <p className="mb-4 text-xs text-slate-500">
                    PNG, JPG or JPEG
                  </p>

                  <input
                    type="file"
                    accept="image/*"
                    className="mx-auto block w-full max-w-xs text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-blue-700"
                  />

                </div>
              </div>

              {/* Contact */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Contact Information <span className="text-blue-600">*</span>
                </label>

                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Enter your phone number or email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              {/* Info */}
              <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                <p className="text-sm leading-6 text-blue-900">
                  <span className="font-bold">Note:</span>{" "}
                  Please provide accurate details so that
                  someone who finds your item can identify it.
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row">

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-1/3"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800 active:scale-[0.98]"
                >
                  Submit Lost Report →
                </button>

              </div>

            </form>
          </div>

          <p className="mt-6 text-center text-xs text-slate-400">
            Campus Lost & Found · Helping belongings find their owners.
          </p>

        </div>
      </section>

    </div>
  );
}

export default ReportLost;
