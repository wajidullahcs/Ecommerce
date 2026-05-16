import React, { useEffect, useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";

const initialValues = {
  productName: "",
  price: "",
  category: "",
  availability: false,
  freeShipping: false,
  description: "",
  image: null,
};

const validationSchema = Yup.object({
  productName: Yup.string().required("Product name is required"),
  price: Yup.number().required("Price is required"),
  category: Yup.string().required("Category is required"),
  description: Yup.string().required("Description is required"),
});

const CategoriesForm = () => {
  const [loader, setLoader] = useState(false);

  const [products, setProducts] = useState([]);

  // CREATE PRODUCT
  const createProduct = async (values) => {
    try {
      setLoader(true);

      const formData = new FormData();

      formData.append("productName", values.productName);
      formData.append("price", values.price);
      formData.append("category", values.category);
      formData.append("availability", values.availability);
      formData.append("freeShipping", values.freeShipping);
      formData.append("description", values.description);
      formData.append("image", values.image);

      const response = await axios.post(
        "http://localhost:9000/v1/product",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      setProducts([...products, response.data.data]);
    } catch (error) {
      console.error("Error:", error.message);
    } finally {
      setLoader(false);
    }
  };

  // GET PRODUCTS
  const getProducts = async () => {
    try {
      const response = await axios.get("http://localhost:9000/v1/product");

      setProducts(response.data.data || []);
    } catch (error) {
      console.log("Data not found");
    }
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:9000/v1/product/${id}`);

      getProducts();
    } catch (error) {
      console.error("Delete Error:", error.message);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  // HANDLE EDIT
  const handleEdit = (product) => {
    console.log("Edit:", product);
  };

  return (
    <div className="flex flex-col items-center mt-10 gap-10">
      {/* FORM */}
      <div className="w-[35vw] p-7 bg-white shadow-lg rounded-xl">
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("values:", values);

            createProduct(values);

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
              <div className="flex flex-col gap-4">
                {/* PRODUCT NAME */}
                <div>
                  <label>Product Name</label>

                  <input
                    type="text"
                    name="productName"
                    placeholder="Enter product name"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.productName}
                    className="w-[450px] py-3 px-3 rounded-lg bg-[#F8F8F8]"
                  />

                  {touched.productName && errors.productName && (
                    <p className="text-red-500 text-sm">{errors.productName}</p>
                  )}
                </div>

                {/* PRICE */}
                <div>
                  <label>Price</label>

                  <input
                    type="number"
                    name="price"
                    placeholder="Enter product price"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.price}
                    className="w-[450px] py-3 px-3 rounded-lg bg-[#F8F8F8]"
                  />

                  {touched.price && errors.price && (
                    <p className="text-red-500 text-sm">{errors.price}</p>
                  )}
                </div>

                {/* CATEGORY DROPDOWN */}
                <div>
                  <label>Category</label>

                  <select
                    name="category"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.category}
                    className="w-[450px] py-3 px-3 rounded-lg bg-[#F8F8F8]"
                  >
                    <option value="">Select Category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Clothes">Clothes</option>
                    <option value="Shoes">Shoes</option>
                    <option value="Mobile">Mobile</option>
                  </select>

                  {touched.category && errors.category && (
                    <p className="text-red-500 text-sm">{errors.category}</p>
                  )}
                </div>

                {/* CHECKBOXES */}
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="availability"
                      checked={values.availability}
                      onChange={handleChange}
                    />

                    <label>Availability</label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="freeShipping"
                      checked={values.freeShipping}
                      onChange={handleChange}
                    />

                    <label>Free Shipping</label>
                  </div>
                </div>

                {/* DESCRIPTION */}
                <div>
                  <label>Product Description</label>

                  <textarea
                    name="description"
                    placeholder="Enter product description"
                    rows="5"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.description}
                    className="w-[450px] py-3 px-3 rounded-lg bg-[#F8F8F8]"
                  ></textarea>

                  {touched.description && errors.description && (
                    <p className="text-red-500 text-sm">{errors.description}</p>
                  )}
                </div>

                {/* IMAGE */}
                <div>
                  <label>Product Image</label>

                  <input
                    type="file"
                    name="image"
                    onChange={(event) => {
                      setFieldValue("image", event.currentTarget.files[0]);
                    }}
                    className="w-[450px] py-3 px-3 rounded-lg bg-[#F8F8F8]"
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="bg-[#2196F3] rounded-lg mt-4 text-white p-3 w-[450px]"
                >
                  {loader ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          )}
        </Formik>
      </div>

      {/* TABLE */}
      <table className="border-collapse border border-gray-300 w-[90%] text-left">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Image</th>
            <th className="border p-2">Product Name</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Availability</th>
            <th className="border p-2">Free Shipping</th>
            <th className="border p-2">Description</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product.id}>
                <td className="p-2 border">{product.id}</td>

                <td className="p-2 border">
                  <img
                    src={product.image}
                    alt="product"
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                <td className="p-2 border">{product.productName}</td>

                <td className="p-2 border">${product.price}</td>

                <td className="p-2 border">{product.category}</td>

                <td className="p-2 border">
                  {product.availability ? "Yes" : "No"}
                </td>

                <td className="p-2 border">
                  {product.freeShipping ? "Yes" : "No"}
                </td>

                <td className="p-2 border">{product.description}</td>

                <td className="p-2 border flex gap-3">
                  <button
                    onClick={() => handleEdit(product)}
                    className="bg-gray-600 p-2 rounded-lg text-white"
                  >
                    <CiEdit size={20} />
                  </button>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    className="bg-red-400 p-2 rounded-lg text-white"
                  >
                    <MdDelete size={20} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9" className="text-center p-3">
                No Data Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CategoriesForm;
