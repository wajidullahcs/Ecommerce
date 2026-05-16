import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link } from "react-router-dom";
import Typography from "../components/common/typography";

const initialValues = {
  email: "",
  password: "",
};

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Invalid email address")
    .required("Required"),

  password: Yup.string()
    .min(6, "At least 6 characters required")
    .required("Required"),
});

const Form = () => (
  <>
    <div className="w-full h-auto relative">
      <div className="space-x-6 px-44 bg-[#F8F8F8] p-4 cursor-pointer mt-8">
        <Link to="/Home">
          <span className="text-[#33A0FF] hover:underline">Home /</span>
        </Link>

        <span className="hover:underline cursor-pointer">
          Sign in
        </span>
      </div>
    </div>

    <div className="flex justify-center mt-10">
      <div className="w-[35vw] h-auto flex justify-center text-start flex-col rounded-lg p-7">
        <div className="mb-4">
          <h1 className="font-bold text-xl">Sign in</h1>

          <p>
            <Typography variant="p">
              Upgrade your tech game with us!
            </Typography>
          </p>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("values:", values);

            // Store data in localStorage
            localStorage.setItem(
              "user",
              JSON.stringify(values)
            );

            alert("Login data stored successfully");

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
              <div className="flex flex-col gap-2">
                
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
                  <div className="text-red-600">
                    {errors.email}
                  </div>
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

                <p>
                  <Typography
                    variant="p"
                    className="text-right text-green-400"
                  >
                    Forget Password?
                  </Typography>
                </p>

                <button
                  type="submit"
                  className="bg-[#2196F3] rounded-lg w-[450px] mt-4 text-white p-3"
                >
                  Sign Up
                </button>

                <p className="flex justify-center mt-6 gap-3">
                  <span>
                    <Typography variant="p">
                      Don't have an account?
                    </Typography>
                  </span>

                  <span>
                    <Typography
                      variant="p"
                      className="text-blue-500"
                    >
                      <Link to="/form">Sign up</Link>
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

export default Form;