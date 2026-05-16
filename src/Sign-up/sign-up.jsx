import React, { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import Typography from "../components/common/typography";
import axios from "axios";

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
};

const validationSchema = Yup.object({
  firstName: Yup.string().required("first name is Required"),
  lastName: Yup.string().required("last name is Required"),
  email: Yup.string().email("Invalid email address").required("Required"),
  password: Yup.string()
    .min(6, "At least 6 characters required")
    .required("Required"),
});

const Form = () => {
  const [loader, setLoader] = useState(false);

  const createUser = async (values) => {
        setLoader(true)
        const response = await axios.post("http://localhost:9000/v1/user", values)
        setLoader(false)
    }

  return (
    <>
      <div className="w-full h-auto relative">
        <div className="space-x-6 px-44 bg-[#F8F8F8] p-4 cursor-pointer mt-8">
          <Link to="/Home">
            <span className="text-[#33A0FF] hover:underline">Home /</span>
          </Link>
          <span className="hover:underline cursor-pointer">Sign Up</span>
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <div className="w-[35vw] h-auto flex justify-center text-start flex-col rounded-lg p-7">
          <div className="mb-4">
            <h1 className="font-bold text-xl ">Sign Up</h1>
            <p>
              <Typography variant="p">
                Upgrade your tech game with us!
              </Typography>
            </p>
          </div>

          <Formik className='bg-black'
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values, { resetForm }) => {
              console.log("values:", values);
              createUser(values); // API call added (already your function)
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
            }) => (
              <form onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2 ">
                  {/* First Name */}
                  <label>Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter first name"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.firstName}
                    className="w-[450px] py-3 rounded-lg bg-[#F8F8F8]"
                  />
                  {touched.firstName && errors.firstName && (
                    <div className="text-red-600">
                      {errors.firstName}
                    </div>
                  )}

                  {/* Last Name */}
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter last name"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.lastName}
                    className="w-[450px] py-3 rounded-lg bg-[#F8F8F8]"
                  />
                  {touched.lastName && errors.lastName && (
                    <div className="text-red-600">
                      {errors.lastName}
                    </div>
                  )}

                  {/* Email */}
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.email}
                    className="w-[450px] py-3 rounded-lg bg-[#F8F8F8]"
                  />
                  {touched.email && errors.email && (
                    <div className="text-red-600">{errors.email}</div>
                  )}

                  {/* Password */}
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    onChange={handleChange}
                    onBlur={handleBlur}
                    value={values.password}
                    className="w-[450px] py-3 rounded-lg bg-[#F8F8F8]"
                  />
                  {touched.password && errors.password && (
                    <div className="text-red-600">
                      {errors.password}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="bg-[#2196F3] rounded-lg mt-4 text-white p-3 w-[450px]"
                  >
                    {loader ? "saving..." : "Submit"}
                  </button>

                  <p className="flex justify-center mt-6 gap-3">
                    <span>
                      <Typography variant="p">
                        Already have account?
                      </Typography>
                    </span>
                    <span>
                      <Typography
                        variant="p"
                        className="text-blue-500"
                      >
                        <Link to="/sign-in">Sign in</Link>
                      </Typography>
                    </span>
                  </p>
                </div>
              </form>
            )}
          </Formik>
        </div>
      </div>
    </>
  );
};

export default Form;