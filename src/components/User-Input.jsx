import { useState } from "react"
function UserInput(){
    return(
        <section id="user-input" className="input-group">
            <ol>
                <label>INITIAL INVESTMENT</label>
                <input type="number"></input>
                <label>EXPECTED RETURN</label>
                <input type="number"></input>
            </ol>
            <ol>
                <label>ANNUAL INVESTMENT</label>
                <input type="number"></input>
                <label>DURATION</label>
                <input type="number"></input>
            </ol>

        </section>
    )
}
export default UserInput;

// initial_investment, Annual, Expected, Duration