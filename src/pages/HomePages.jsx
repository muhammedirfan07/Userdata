import React, { useContext, useState } from 'react'
import Todolist from './Todolist'
import { addUser, editUser } from '../server/allApi'
import { addUserDetailsContext, editUserDetailsContext } from '../context/ContextApi'


const HomePages = () => {
  const [showform, SetShowForm] = useState(false)
  const [todoDetails, SetTodoDetails] = useState({})
  const {addUserDetails,SetAddUserDetails}=useContext(addUserDetailsContext)
  const {editUserDetails,setEditUserDetails}=useContext(editUserDetailsContext)
  const [searchKey,setSearchkey]=useState("")
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    gender: '',
    mobileNo: '',
    address: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const formHandle = async (e) => {
    e.preventDefault()
    SetTodoDetails(formData)
    console.log("new details", formData)

    const { name, email, gender, mobileNo, address, id } = formData
    if (name && email && gender && mobileNo && address) {
      try {
        let result
        if (id) {
          result =await editUser(id,formData)
          if(result.status===200){
           setEditUserDetails(result)
            alert(" update successfully")
           
          }

        } else {
          result = await addUser(formData)
          if (result.status === 406) {
            alert(result.response?.data?.message)
          }
          
          if (result.status === 200) {
            alert("add sucess full")
              SetAddUserDetails(result)
          }
        }

        setFormData({
          name: '',
          email: '',
          gender: '',
          mobileNo: '',
          address: ''
        })
        SetShowForm(false)


      } catch (error) {
        console.log(error)
      }
    } else {
      alert(" full fill the form ")
    }

  }

  const ippu = () => {
    console.log("button clicked")
  }

  return (
    <>
      <div className="relative min-h-screen bg-red-200">
        <div className='py-4 px-3 flex justify-between'>
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            onClick={() => { SetShowForm(true) }}
          >
            Todo
          </button>
          <input onChange={(e)=>setSearchkey(e.target.value)} className= 'border rounded-2xl border-black px-2 py-1' type="text" placeholder='search user name...' />
        </div>

        <div className={`fixed top-0 left-0 h-full w-full md:w-1/2 bg-green-100 z-50 px-4 py-6 transition-transform duration-500 ease-in-out ${showform ? `translate-x-0` : `-translate-x-full`}`}>
          <button
            className="float-right cursor-pointer font-bold text-xl"
            onClick={() => {
              SetShowForm(false)
              ippu()
            }}
          >
            X
          </button>

          <form className="mt-10 space-y-5">
            <input
              type="text"
              placeholder="Name"
              className="w-full border-2 rounded-md p-2 text-black mb-6"
              name='name'
              value={formData.name}
              onChange={handleInputChange}
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full border-2 rounded-md p-2 text-black mb-6"
              name='email'
              value={formData.email}
              onChange={handleInputChange}
              required
            />

            <div className="mb-6 text-black">
              <label className="font-semibold block mb-2">Select Gender:</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    className="accent-blue-600"
                    checked={formData.gender === 'male'}
                    onChange={handleInputChange}
                    required
                  />
                  Male
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    className="accent-pink-500"
                    checked={formData.gender === 'female'}
                    onChange={handleInputChange}
                  />
                  Female
                </label>
              </div>
            </div>

            <input
              type="number"
              placeholder="Mobile Number"
              name='mobileNo'
              className="w-full border-2 rounded-md p-2 text-black mb-6"
              value={formData.mobileNo}
              onChange={handleInputChange}
            />
            <textarea
              placeholder="Address"
              name="address"
              className="w-full border-2 rounded-md p-2 text-black mb-6"
              value={formData.address}
              onChange={handleInputChange}
            ></textarea>

            <div className="w-full flex justify-end gap-4">
              <button
                type="button"
                className="px-4 py-1 bg-red-400 rounded-full hover:bg-red-700 text-white"
                onClick={() => {
                  setFormData({
                    name: '',
                    email: '',
                    gender: '',
                    mobileNo: '',
                    address: ''
                  })
                }}
              >
                Clear
              </button>
              <button
                type="button"
                className="px-4 py-1 bg-blue-400 rounded-full hover:bg-blue-700 text-white"
                onClick={formHandle}
              >
                Add
              </button>
            </div>
          </form>
        </div>

        <Todolist SetShowForm={SetShowForm} formData={formData} setFormData={setFormData} setSearchkey={setSearchkey} searchKey={searchKey} />
      </div>
    </>
  )
}

export default HomePages