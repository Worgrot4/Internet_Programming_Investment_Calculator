import UserInput from "./components/User-Input"
import Header from "./components/Header"
import Result from "./components/Result"
import { useState } from "react"

function App() {
  const [init, setInit] = useState("")
  const [exp, setExp] = useState("")
  const [ann, setAnn] = useState("")
  const [dur, setDur] = useState("")

  return (
    <body>
      <Header />
        <section id="user-input" className="input-group">
          <div>
            <p>
              <UserInput title="INITIAL INVESTMENT" variable={init} setter={setInit}/>
            </p>
            <p>
              <UserInput title="EXPECTED RETURN" variable={exp} setter={setExp}/>
            </p>
          </div>
          <div>
            <p>
              <UserInput title="ANNUAL INVESTMENT" variable={ann} setter={setAnn}/>
            </p>
            <p>
              <UserInput title="DURATION" variable={dur} setter={setDur}/>
            </p>
          </div>
        </section>
        <Result initValue={init} expValue={exp} annValue={ann} durValue={dur}/>
    </body>
  )
}

export default App
