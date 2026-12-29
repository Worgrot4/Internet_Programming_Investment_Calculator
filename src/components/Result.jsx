import { calculateInvestmentResults, formatter } from "../util/investment";
function Result({init, exp, ann, dur}){
    let results
    function calculate() {
        dur>=1 ? results = calculateInvestmentResults({
            initialInvestment: Number(init),
            annualInvestment: Number(ann),
            expectedReturn: Number(exp),
            duration: Number(dur)
        }) : results=null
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
                                <td>{formatter.format((row.valueEndOfYear - ((1+rowIndex)*ann+Number(init))))}</td>
                                <td>{formatter.format((1+rowIndex)*ann+Number(init))}</td>
                            </tr>
                        )) : ""
                    }
                </tbody>
            
            </table>
            {results ? "" : "Duration must be 1 or greater"}
        </>
    )
}
export default Result;