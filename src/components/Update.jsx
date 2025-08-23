function Update({items,SetShowForm,setFormData }) {
   
   
const updateUser =(e)=>{
    e.preventDefault()
    console.log("update button clicked...");
    
    
    setFormData({
        id:items._id,name:items.name,email:items.email,mobileNo:items.mobileNo,gender:items.gender,address:items.address
    })
    SetShowForm(true)
    
    
}
  return (
    <>
    <button className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-700"
            onClick={updateUser}>
              Update
            </button>
            </>
  )
}

export default Update