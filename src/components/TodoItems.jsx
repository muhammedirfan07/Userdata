import React, { useContext, useEffect, useState } from 'react'
import { deleteUser, getAllUser } from '../server/allApi'
import Update from './Update'
import { addUserDetailsContext, editUserDetailsContext } from '../context/ContextApi'

function TodoItems({ SetShowForm, setFormData,setSearchKey,searchKey }) {
  const [allUsre, setAllUser] = useState([])
  const { addUserDetails, SetAddUserDetails } = useContext(addUserDetailsContext)
  const { editUserDetails, setEditUserDetails } = useContext(editUserDetailsContext)
  useEffect(() => {
    getAllUSer()
  }, [searchKey,addUserDetails, editUserDetails])


  const getAllUSer = async () => {
    const result = await getAllUser(searchKey)
    try {
      if (result.status === 200) {
        setAllUser(result.data)
        console.log(result.data);

      }

    } catch (error) {
      console.log(error);

    }


  }
  const removeUser = async (id) => {
    console.log("id", id);

    try {
      await deleteUser(id)
      getAllUSer()

    } catch (err) {
      console.log(err);

    }
  }


  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {allUsre?.length > 0 ?
          allUsre?.map(items => (<div key={items?._id} className="bg-white p-4 rounded-lg shadow-md border relative group">
            <div className="absolute top-2 right-2 md:hidden group-hover:flex gap-2">
              <button onClick={() => removeUser(items?._id)} className="px-2 md:m-0 me-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-700">
                Delete
              </button>
              <Update items={items} SetShowForm={SetShowForm} setFormData={setFormData} />
            </div>
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{items?.name}</h3>
            <p className="text-sm"><span className='font-bold'>📧 Email:</span>{items?.email} </p>
            <p className="text-sm"><span className='font-bold'>📞 Mobile:</span>{items?.mobileNo}</p>
            <p className="text-sm"><span className='font-bold'>🧍 Gender:</span> {items?.gender}</p>
            <p className="text-sm"><span className='font-bold'>🏠 Address:</span>{items?.address}</p>
          </div>)) :
          <div >
            <img src="https://cdn.dribbble.com/userupload/28628569/file/original-edbc9b1a905204e54ac50ca36215712a.jpg" alt="image" />
          </div>
        }

      </div>
    </>
  )
}

export default TodoItems