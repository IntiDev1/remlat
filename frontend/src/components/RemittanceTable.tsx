// frontend/src/components/RemittanceTable.tsx
// Muestra los últimos eventos RemittanceSent leyendo on-chain con viem,
// optimizado para un mejor manejo de estado y tipado.

import { useEffect, useState } from "react";
import {
  createPublicClient,
  http,
  parseAbiItem,
  formatUnits,
  type Address,
} from "viem";
import { CHAIN, REMITTANCE_ADDRESS } from "../lib/constants";

// Tipado de los argumentos del evento, inferido por parseAbiItem
// Viem es excelente para esto!
const remittanceSentEvent = parseAbiItem(
  "event RemittanceSent(address indexed sender,address indexed recipient,address indexed token,uint256 amount,string countryPair,string note)"
);
type RemittanceSentArgs = typeof remittanceSentEvent extends {
  inputs: readonly unknown[];
}
  ? {
      [K in typeof remittanceSentEvent["inputs"][number] as K extends {
        indexed: true;
      }
        ? K["name"]
        : never]: unknown;
    } & {
      [K in typeof remittanceSentEvent["inputs"][number] as K extends {
        indexed: false;
      }
        ? K["name"]
        : never]: unknown;
    }
  : never;

type Row = {
  sender: Address;
  recipient: Address;
  token: Address;
  amount: bigint;
  countryPair: string;
  note: string;
  tx: `0x${string}`;
};

export default function RemittanceTable() {
  const [rows, setRows] = useState<Row[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const client = createPublicClient({ chain: CHAIN, transport: http() });

    const fetchRemittances = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const latest = await client.getBlockNumber();
        // Buscar solo los últimos 100 bloques para ser más eficiente
        const from = latest > 100n ? latest - 100n : 0n;

        const logs = await client.getLogs({
          address: REMITTANCE_ADDRESS as Address,
          fromBlock: from,
          toBlock: "latest",
          event: remittanceSentEvent,
        });

        // Mapear logs, manteniendo un tipado estricto
        const r: Row[] = logs
          .slice(-20)
          .reverse()
          .map((log) => {
            // Viem infiere los tipos de los args
            const args = log.args as RemittanceSentArgs;
            return {
              sender: args.sender,
              recipient: args.recipient,
              token: args.token,
              amount: args.amount,
              countryPair: args.countryPair,
              note: args.note,
              tx: log.transactionHash,
            };
          });

        setRows(r);
      } catch (e) {
        console.error("Failed to fetch remittance logs:", e);
        setError("Failed to load remittance history. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchRemittances();
  }, []);

  if (isLoading) {
    return (
      <div className="card">
        <h3>Historial</h3>
        <p>Cargando historial de remesas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card">
        <h3>Historial</h3>
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Historial</h3>
      <table>
        <thead>
          <tr>
            <th>De</th>
            <th>Para</th>
            <th>Monto</th>
            <th>Par</th>
            <th>Nota</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.tx}>
              <td>{r.sender.slice(0, 6)}…{r.sender.slice(-4)}</td>
              <td>{r.recipient.slice(0, 6)}…{r.recipient.slice(-4)}</td>
              {/* Formateo de cantidad con la utilidad de viem */}
              <td>{formatUnits(r.amount, 6)} mUSD</td>
              <td>{r.countryPair}</td>
              <td>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length === 0 && (
        <p>Aún no hay transacciones de remesa para mostrar.</p>
      )}
    </div>
  );
}