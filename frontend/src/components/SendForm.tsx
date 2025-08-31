// frontend/src/components/SendForm.tsx
// Hace approve + sendDirect contra el contrato de Remittance.

import { useState } from "react";
import { parseUnits, isAddress } from "viem";
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { CHAIN, REMITTANCE_ADDRESS, MOCK_USD_ADDRESS } from "../lib/constants";

export default function SendForm() {
  const { address } = useAccount();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("10"); // 10 mUSD
  const [pair, setPair] = useState("BO-CL");
  const [note, setNote] = useState("familia");
  const [error, setError] = useState<string | null>(null);

  const { writeContract, data: hash } = useWriteContract();
  const { isLoading, isSuccess } = useWaitForTransactionReceipt({ hash });

  const onSend = async () => {
    setError(null);
    if (!isAddress(to)) {
      setError("La dirección del receptor no es válida.");
      return;
    }
    if (Number(amount) <= 0) {
      setError("El monto debe ser mayor a 0.");
      return;
    }

    const value = parseUnits(amount, 6); // mUSD (6 decimales)

    try {
      // 1) approve(MockUSD -> Remittance)
      await writeContract({
        abi: [{
          type: "function",
          name: "approve",
          stateMutability: "nonpayable",
          inputs: [{ name: "spender", type: "address" }, { name: "amount", type: "uint256" }],
          outputs: [{ type: "bool" }]
        }],
        address: MOCK_USD_ADDRESS as `0x${string}`,
        functionName: "approve",
        args: [REMITTANCE_ADDRESS as `0x${string}`, value],
        chainId: CHAIN.id,
      });

      // 2) sendDirect
      await writeContract({
        abi: [{
          type: "function",
          name: "sendDirect",
          stateMutability: "nonpayable",
          inputs: [
            { name: "token", type: "address" },
            { name: "recipient", type: "address" },
            { name: "amount", type: "uint256" },
            { name: "countryPair", type: "string" },
            { name: "note", type: "string" }
          ],
          outputs: []
        }],
        address: REMITTANCE_ADDRESS as `0x${string}`,
        functionName: "sendDirect",
        args: [MOCK_USD_ADDRESS as `0x${string}`, to as `0x${string}`, value, pair, note],
        chainId: CHAIN.id,
      });
    } catch (e : any) {
      setError(e?.shortMessage || e?.message || "Fallo al enviar la remesa.");
    }
  };

  return (
    <div className="card">
      <h3>Enviar Remesa (mUSD)</h3>
      <input placeholder="0xRecipient" value={to} onChange={e=>setTo(e.target.value)} />
      <input placeholder="Monto (mUSD)" value={amount} onChange={e=>setAmount(e.target.value)} />
      <input placeholder="País-Origen/Destino (BO-CL)" value={pair} onChange={e=>setPair(e.target.value)} />
      <input placeholder="Nota (opcional)" value={note} onChange={e=>setNote(e.target.value)} />
      <button onClick={onSend} disabled={!address || isLoading}>Enviar</button>
      {error && <p style={{color:"#f77"}}>⚠️ {error}</p>}
      {isSuccess && <p>✅ Transacción confirmada</p>}
    </div>
  );
}
