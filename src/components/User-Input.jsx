import { useState } from "react"
function UserInput({variable, setter, name}){
    function change(event) {
        setter(event.target.value)
    }
    return(
        <>
            <label>{name}</label>
            <input onChange={change} value = {variable} type="number"></input>
        </>
    )
}
export default UserInput;

// initial_investment, Annual, Expected, Duration