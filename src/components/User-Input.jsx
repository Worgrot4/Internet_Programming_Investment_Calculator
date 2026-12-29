import { useState } from "react"
function UserInput(){
    const [Initial, setInitial] = useState()
    const [Annual, setAnnual] = useState()
    const [Expected, setExpected] = useState()
    const [Duration, setDuration] = useState()


    return(
        <section id="user-input" className="input-group">
            <ol>
                <label>INITIAL INVESTMENT</label>
                <input onChange={handleChangedInitial}ref={initialRef}type="number"></input>
                <label>EXPECTED RETURN</label>
                <input onChange={handleChangedExpected}ref={expectedRef} type="number"></input>
            </ol>
            <ol>
                <label>ANNUAL INVESTMENT</label>
                <input onChange={handleChangedAnnual}ref={annualRef}type="number"></input>
                <label>DURATION</label>
                <input onChange={handleChangedDuration}ref={durationRef}type="number"></input>
            </ol>

        </section>
    )
}
export default UserInput;

// initial_investment, Annual, Expected, Duration