// frontend/src/App.tsx

//import { useState } from 'react'
import ConnectWallet from "./components/ConnectWallet";
import SendForm from "./components/SendForm";
import RemittanceTable from "./components/RemittanceTable";



function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
      <header>
        <h2>Remesas LATAM (Demo)</h2>
        <ConnectWallet />
      </header>
      <SendForm />
      <RemittanceTable />
      <footer>
        <small>Open-source • Built for Aleph '25</small>
      </footer>
    </div>
    </>
  )
}

export default App


