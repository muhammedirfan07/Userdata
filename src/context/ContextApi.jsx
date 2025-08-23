import React, { useState } from 'react'
import { createContext } from 'react'
 export  const addUserDetailsContext =createContext()
 export const editUserDetailsContext =createContext()
const  ContextApi=({children})=> {
    const [addUserDetails,SetAddUserDetails]=useState("")
    const [editUserDetails,setEditUserDetails]=useState("")
  return (
    <editUserDetailsContext.Provider value={{editUserDetails,setEditUserDetails}}>
        <addUserDetailsContext.Provider value={{addUserDetails,SetAddUserDetails}}>
            {children}
        </addUserDetailsContext.Provider>
    </editUserDetailsContext.Provider>
    
  )
}

export default ContextApi