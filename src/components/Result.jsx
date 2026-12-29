import { calculateInvestmentResults, formatter } from "../util/investment";
function Result({initValue, expValue, annValue, durValue}){
    let results
    function calculate() {
        durValue>=1 ? results = calculateInvestmentResults({
            initialInvestment: Number(initValue),
            annualInvestment: Number(annValue),
            expectedReturn: Number(expValue),
            duration: Number(durValue)
        }) : results=null
    }

    function errorMessage() {
        return (<p className="center">Duration must be 1 or greater</p>)
    }
    return(
        <>
            <table className="center" id="result">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest (Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>

                <tbody>
                    {calculate()}
                    {
                        results ? results.map((row, rowIndex)=> (
                            <tr key={rowIndex}>
                                <td>{row.year}</td>
                                <td>{formatter.format(row.valueEndOfYear)}</td>
                                <td>{formatter.format(row.interest)}</td>
                                <td>{formatter.format((row.valueEndOfYear - ((1+rowIndex)*annValue+Number(initValue))))}</td>
                                <td>{formatter.format((1+rowIndex)*annValue+Number(initValue))}</td>
                            </tr>
                        )) : ""
                    }
                </tbody>
            
            </table>
            {durValue>=1 ? "" : errorMessage()}
        </>
    )
}
export default Result;