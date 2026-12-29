import UserInput from "./components/User-Input"
import Header from "./components/Header"
import Result from "./components/Result"
import { useState } from "react"

function App() {
  const [init, setInit] = useState("")
  const [exp, setExp] = useState("")
  const [ann, setAnn] = useState("")
  const [dur, setDur] = useState("")

  function handleChangedInitial() {
    setInit()
  }
  function handleChangedExpected() {
    setExp()
  }
  function handleChangedAnnual() {
    setAnn()
  }
  function handleChangedDuration() {
    setDur()
  }

  return (
    <>
      <Header />
      <section id="user-input" className="input-group">
        <ol>
          <UserInput name="INITIAL INVESTMENT" variable={init} setter={setInit}/>
          <UserInput name="EXPECTED RETURN" variable={exp} setter={setExp}/>
        </ol>
        <ol>
          <UserInput name="ANNUAL INVESTMENT" variable={ann} setter={setAnn}/>
          <UserInput name="DURATION" variable={dur} setter={setDur}/>
        </ol>
      </section>
      <Result />
    </>
  )
}

export default App
