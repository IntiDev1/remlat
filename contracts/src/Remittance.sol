// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transferFrom(
        address from,
        address to,
        uint256 amount
    ) external returns (bool);
}

contract Remittance {
    // Si la cadena de caracteres es muy larga, gastará más gas.
    // Considera usar un enum o un uint para `countryPair` y `note`
    // si las opciones son limitadas y quieres una optimización extrema.
    event RemittanceSent(
        address indexed sender,
        address indexed recipient,
        address indexed token,
        uint256 amount,
        string countryPair,
        string note
    );

    // Envío directo (requiere approve del usuario en el token)
    function sendDirect(
        address token,
        address recipient,
        uint256 amount,
        string calldata countryPair,
        string calldata note
    ) external {
        // Validación de entradas con mensajes de error cortos para ahorrar gas
        require(msg.sender != address(0), "msg.sender zero");
        require(recipient != address(0), "recipient zero");
        require(amount > 0, "amount zero");

        // Utilizar un booleano temporal para la llamada externa a `transferFrom`
        // puede ser más eficiente si no se necesitan muchas validaciones adicionales.
        bool success = IERC20(token).transferFrom(
            msg.sender,
            recipient,
            amount
        );
        require(success, "transfer failed");

        // La emisión del evento no tiene un impacto significativo en el gas
        // de la transacción, pero es crucial para el frontend.
        emit RemittanceSent(
            msg.sender,
            recipient,
            token,
            amount,
            countryPair,
            note
        );
    }
}
