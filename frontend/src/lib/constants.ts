
// frontend/src/lib/constants.ts
// Mantiene las constantes de la cadena y las direcciones de contrato de manera segura.

import { defineChain } from "viem";

// --------------------------------------------------
// Variables de Entorno
// Es una buena práctica para ocultar información sensible o específica del entorno.
// Renombra .env.example a .env.local y añade tus valores allí.
// --------------------------------------------------
export const REMITTANCE_ADDRESS = process.env.NEXT_PUBLIC_REMITTANCE_ADDRESS as `0x${string}`;
export const MOCK_USD_ADDRESS   = process.env.NEXT_PUBLIC_MOCK_USD_ADDRESS as `0x${string}`;
export const WC_PROJECT_ID      = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID as string;


// --------------------------------------------------
// Configuración de la Cadena
// --------------------------------------------------
export const CHAIN = defineChain({
  id: 80002,
  name: "Polygon Amoy",
  nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
  rpcUrls: { default: { http: ["https://rpc-amoy.polygon.technology"] } },
  blockExplorers: {
    default: {
      name: "PolygonScan",
      url: "https://amoy.polygonscan.com" // URL actualizada para Amoy
    },
  },
});