import { useState } from "react"
function UserInput({variable, setter, title}){
    function change(event) {
        setter(event.target.value)
    }
    return(
        <>
            <label>{title}</label>
            <input onChange={change} value = {variable} type="number"></input>
        </>
    )
}
export default UserInput;