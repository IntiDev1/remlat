// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Script.sol";
import "forge-std/console2.sol";
import "../src/MockUSD.sol";
import "../src/Remittance.sol";

// Se usan los interfaces para una mejor tipificación, pero
// la mejor práctica es importar el contrato directamente
// ya que ya están en el mismo proyecto.
interface IMockUSD {
    function mint(address to, uint256 amount) external;
}

contract Deploy is Script {
    function run() external {
        uint256 pk = vm.envUint("PRIVATE_KEY");
        address me = vm.addr(pk);
        vm.startBroadcast(pk);

        // Deploy MockUSD
        MockUSD mock = new MockUSD();

        // Mint 1,000 mUSD (6 decimales)
        mock.mint(me, 1_000_000_000); // 1,000 * 10^6

        // Deploy Remittance
        Remittance remit = new Remittance();

        vm.stopBroadcast();

        console2.log("MOCK_USD:", address(mock));
        console2.log("REMITTANCE:", address(remit));
    }
}
