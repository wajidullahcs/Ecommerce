import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import Form from '../../Sign-up/sign-up'
import CategoriesForm from '../Admin-Panal/catogries';
import ProductForm from './productForm';

const Admin = () => {

  const [users, setUsers] = useState([])
  const [editUser, setEditUser] = useState(null)
  const [showForm, setShowForm] = useState(true)
  const [showCategories, setShowCategories] = useState(false)
  const [showProducts, setShowProducts] = useState(false)

  // ✅ GET USERS
  const getUsers = async () => {
    try {
      const response = await axios.get("http://localhost:9000/v1/users")
      setUsers(response.data.data || [])
    } catch (error) {
      console.error("Fetch Error:", error.message)
    }
  }

  // ✅ DELETE USER
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:9000/v1/user/${id}`)
      getUsers()
    } catch (error) {
      console.error("Delete Error:", error.message)
    }
  }

  // ✅ EDIT USER
  const handleEdit = (user) => {
    setEditUser(user)
    setShowCategories(false)
    setShowProducts(false)
    setShowForm(true)
  }

  // ✅ UPDATE USER
  const updateUser = async () => {
    try {
      await axios.put(
        `http://localhost:9000/v1/user/${editUser.id}`,
        {
          firstName: editUser.firstName,
          lastName: editUser.lastName,
          email: editUser.email,
        }
      )

      setEditUser(null)
      getUsers()

    } catch (error) {
      console.error("Update Error:", error.response?.data || error.message)
    }
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className='mt-10'>

      {/* ADD FORM BUTTON */}
      <button
        onClick={() => {
          setShowForm(true)
          setShowCategories(false)
          setShowProducts(false)
          setEditUser(null)
        }}
        className='bg-blue-500 text-white font-bold px-6 py-3 rounded-lg ml-auto block hover:-translate-y-2 m-2 transition-all duration-500'>
        Add Form
      </button>

      <div className='w-full flex gap-4 bg-blue-100 p-5'>

        {/* SIDEBAR */}
        <div className='w-1/4 bg-white shadow-lg h-[250px] rounded-2xl transition-all duration-300 hover:shadow-3xl hover:-translate-y-2'>

          <div className='w-full font-semibold text-lg flex flex-col gap-3 p-4'>

            {/* USERS */}
            <p
              onClick={() => {
                setShowForm(true)
                setShowCategories(false)
                setShowProducts(false)
                setEditUser(null)
              }}
              className='cursor-pointer px-3 py-2 rounded-lg hover:bg-blue-500 hover:text-white'>
              Users
            </p>

            {/* PRODUCTS */}
            <p
              onClick={() => {
                setShowProducts(true)
                setShowCategories(false)
                setShowForm(false)
                setEditUser(null)
              }}
              className='cursor-pointer px-3 py-2 rounded-lg hover:bg-blue-500 hover:text-white'>
              Products
            </p>

            {/* CATEGORIES */}
            <p
              onClick={() => {
                setShowCategories(true)
                setShowProducts(false)
                setShowForm(false)
                setEditUser(null)
              }}
              className='cursor-pointer px-3 py-2 rounded-lg hover:bg-blue-500 hover:text-white'>
              Categories
            </p>

            <p className='cursor-pointer px-3 py-2 rounded-lg hover:bg-blue-500 hover:text-white'>
              Currency
            </p>

          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className='flex flex-col w-full'>

          <h1 className='font-bold text-xl mb-4'>Admin Panel</h1>

          {/* USER FORM */}
          {showForm && (
            <div className='mb-6'>
              <Form />
            </div>
          )}

          {/* CATEGORY FORM */}
          {showCategories && (
            <div className='mb-6'>
              <CategoriesForm />
            </div>
          )}

          {/* PRODUCT FORM */}
          {showProducts && (
            <div className='mb-6'>
              <ProductForm />
            </div>
          )}

          {/* EDIT FORM */}
          {editUser && !showCategories && !showProducts && (
            <div className='bg-white p-4 mb-4 rounded shadow'>

              <h2 className='mb-2 font-bold'>Edit User</h2>

              <input
                type="text"
                value={editUser.firstName || ""}
                onChange={(e) =>
                  setEditUser({ ...editUser, firstName: e.target.value })
                }
                className='border p-2 m-1'
              />

              <input
                type="text"
                value={editUser.lastName || ""}
                onChange={(e) =>
                  setEditUser({ ...editUser, lastName: e.target.value })
                }
                className='border p-2 m-1'
              />

              <input
                type="email"
                value={editUser.email || ""}
                onChange={(e) =>
                  setEditUser({ ...editUser, email: e.target.value })
                }
                className='border p-2 m-1'
              />

              <button
                onClick={updateUser}
                className='bg-green-500 text-white p-2 m-1 rounded'
              >
                Update
              </button>

            </div>
          )}

          {/* USER TABLE */}
          {showForm && !showCategories && !showProducts && (

            <table className="w-full border-gray-300 text-left">

              <thead className="bg-gray-600 text-white">
                <tr>
                  <th className="p-2 border">ID</th>
                  <th className="p-2 border">First Name</th>
                  <th className="p-2 border">Last Name</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Role</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user.id}>

                      <td className="p-2 border">{user.id}</td>

                      <td className="p-2 border">{user.firstName}</td>

                      <td className="p-2 border">{user.lastName}</td>

                      <td className="p-2 border">{user.email}</td>

                      <td className="p-2 border">
                        {user.role || "User"}
                      </td>

                      <td className="p-2 border flex gap-3">

                        <button
                          onClick={() => handleEdit(user)}
                          className='bg-gray-600 p-2 rounded-lg text-white'>
                          <CiEdit size={20} />
                        </button>

                        <button
                          onClick={() => deleteUser(user.id)}
                          className='bg-red-400 p-2 rounded-lg text-white'>
                          <MdDelete size={20} />
                        </button>

                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center p-3">
                      No Data Found
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          )}

        </div>
      </div>
    </div>
  )
}

export default Admin