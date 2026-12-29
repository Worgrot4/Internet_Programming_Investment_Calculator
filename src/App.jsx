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
        <div>
          <UserInput title="INITIAL INVESTMENT" variable={init} setter={setInit}/>
          <UserInput title="EXPECTED RETURN" variable={exp} setter={setExp}/>
        </div>
        <div>
          <UserInput title="ANNUAL INVESTMENT" variable={ann} setter={setAnn}/>
          <UserInput title="DURATION" variable={dur} setter={setDur}/>
        </div>
      </section>
      <Result init={init} exp={exp} ann={ann} dur={dur}/>
    </>
  )
}

export default App
