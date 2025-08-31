// frontend/src/components/ConnectWallet.tsx

import { useState } from "react";
import { useAccount, useConnect, useDisconnect } from "wagmi";

export default function ConnectWallet() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, pendingConnector } = useConnect();
  const { disconnect } = useDisconnect();
  const [showOptions, setShowOptions] = useState(false);

  // Si ya está conectado, solo mostramos el botón de desconexión.
  if (isConnected) {
    return (
      <button className="connect-btn" onClick={() => disconnect()}>
        {address?.slice(0, 6)}...{address?.slice(-4)} (Desconectar)
      </button>
    );
  }

  // Si no está conectado, mostramos el menú de conexión.
  return (
    <div className="connect-menu-container">
      <button className="connect-btn" onClick={() => setShowOptions(!showOptions)}>
        Conectar Wallet
      </button>

      {showOptions && (
        <div className="connect-options-dropdown">
          {connectors.map((connector) => (
            <button
              key={connector.uid}
              onClick={() => connect({ connector })}
              disabled={pendingConnector?.uid === connector.uid} // Uso de pendingConnector
              className="connector-option"
            >
              {connector.name}
              {pendingConnector?.uid === connector.uid && " (conectando...)"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}