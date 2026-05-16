import React, { useState, useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import Typography from "../../components/common/typography";
import axios from "axios";

const initialValues = {
  productName: "",
  productPrice: "",
  Catogry: "",
  shipping: false,
  availability: false,
  textArea: "",
  image: "",
};

const validationSchema = Yup.object({
  productName: Yup.string().required("product name is Required"),
  productPrice: Yup.number().required("price is Required"),
  Catogry: Yup.string().required("catogry is Required"),
  shipping: Yup.boolean(),
  availability: Yup.boolean(),
  textArea: Yup.string().required("textArea is Required"),
  image: Yup.mixed().required("image is Required"),
});

const ProductForm = () => {
  const [categories, setCategories] = useState([]);
  const [loader, setLoader] = useState(false);

 
  const getProduct = async () => {
    try {
      const response = await axios.get("http://localhost:9000/v1/category");
      setCategories(response.data.data || []);
    } catch (error) {
      console.error("Fetch Error:", error.message);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex justify-center items-center p-6">
        <div className="w-full max-w-2xl bg-white shadow-2xl rounded-3xl p-10 border border-gray-100">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-800">
              Add New Product
            </h1>
            <p className="text-gray-500 mt-2">
              Fill all product details carefully
            </p>
          </div>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              console.log("values:", values);
              createUser(values);
              resetForm();
            }}
          >
            {({
              values,
              handleChange,
              touched,
              handleBlur,
              handleSubmit,
              errors,
              setFieldValue,
            }) => (
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-5">
                  {/* Product Name */}
                  <div>
                    <label className="block mb-2 font-semibold text-gray-700">
                      Product Name
                    </label>
                    <input
                      type="text"
                      name="productName"
                      placeholder="Enter product name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.productName}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    />

                    {touched.productName && errors.productName && (
                      <div className="text-red-500 text-sm mt-1">
                        {errors.productName}
                      </div>
                    )}
                  </div>

                  {/* Product Price */}
                  <div>
                    <label className="block mb-2 font-semibold text-gray-700">
                      Product Price
                    </label>
                    <input
                      type="number"
                      name="productPrice"
                      placeholder="Enter product price"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.productPrice}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                    />

                    {touched.productPrice && errors.productPrice && (
                      <div className="text-red-500 text-sm mt-1">
                        {errors.productPrice}
                      </div>
                    )}
                  </div>

                  <select
                    name="Catogry"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.Catogry}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
                  >
                    <option value="">Select Category</option>
                    {categories.map((catogry) => (
                      <option key={catogry.id} value={catogry.catogriesName}>
                        {catogry.catogriesName}
                      </option>
                    ))}
                  </select>

                  {/* Checkboxes */}
                  <div className="flex gap-10 mt-2">
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        name="shipping"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        checked={values.shipping}
                        className="w-5 h-5 accent-blue-600"
                      />

                      <label className="font-medium text-gray-700">
                        Shipping Available
                      </label>
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        name="availability"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        checked={values.availability}
                        className="w-5 h-5 accent-blue-600"
                      />

                      <label className="font-medium text-gray-700">
                        In Stock
                      </label>
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block mb-2 font-semibold text-gray-700">
                      Description
                    </label>

                    <textarea
                      name="textArea"
                      placeholder="Enter product description"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.textArea}
                      rows="5"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 resize-none"
                    />

                    {touched.textArea && errors.textArea && (
                      <div className="text-red-500 text-sm mt-1">
                        {errors.textArea}
                      </div>
                    )}
                  </div>

                  {/* Image */}
                  <div>
                    <label className="block mb-2 font-semibold text-gray-700">
                      Upload Image
                    </label>

                    <input
                      type="file"
                      name="image"
                      onChange={(event) => {
                        setFieldValue("image", event.currentTarget.files[0]);
                      }}
                      className="w-full border border-dashed border-gray-400 p-4 rounded-xl bg-gray-50 cursor-pointer"
                    />

                    {touched.image && errors.image && (
                      <div className="text-red-500 text-sm mt-1">
                        {errors.image}
                      </div>
                    )}
                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 rounded-xl shadow-lg transition-all duration-300">
                   Submit
                  </button>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
};

export default ProductForm;
