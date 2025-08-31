// frontend/src/lib/wagmi-config.ts
// Configuración principal de wagmi para tu aplicación.

import { http, createConfig } from "wagmi";
import { injected, walletConnect, coinbaseWallet } from "wagmi/connectors";
import { CHAIN, WC_PROJECT_ID } from "./constants";

const connectors = [];

// Agrega el conector inyectado (MetaMask, etc.)
if (typeof window !== "undefined") {
  connectors.push(injected());
}

// Agrega WalletConnect si hay un ID de proyecto configurado
if (WC_PROJECT_ID) {
  connectors.push(
    walletConnect({
      projectId: WC_PROJECT_ID,
      showQrModal: true,
    })
  );
}

// Agrega el conector de Coinbase Wallet
connectors.push(coinbaseWallet({ appName: "Remittance App" }));


export const wagmiConfig = createConfig({
  chains: [CHAIN],
  connectors: connectors,
  transports: {
    [CHAIN.id]: http(),
  },
  multiInjectedProviderDiscovery: false, // Recomendado para evitar errores
});