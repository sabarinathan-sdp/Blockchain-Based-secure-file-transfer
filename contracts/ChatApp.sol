// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract UserRegistry {
    string[] public names;
    address[] public userAddresses;
    mapping(bytes32 => address) public addressByNameHash;
    mapping(address => string) public messages;

    function addUser(string memory _name, address _userAddress) external {
        bytes32 nameHash = keccak256(abi.encodePacked(_name));
        require(addressByNameHash[nameHash] == address(0), "User with this name already exists");
        names.push(_name);
        userAddresses.push(_userAddress);
        addressByNameHash[nameHash] = _userAddress;
    }

    function getAddressByName(string memory _name) external view returns (address) {
        bytes32 nameHash = keccak256(abi.encodePacked(_name));
        return addressByNameHash[nameHash];
    }

    function sendMessage(string memory _name, string memory _message) external {
        bytes32 nameHash = keccak256(abi.encodePacked(_name));
        address receiverAddress = addressByNameHash[nameHash];
        require(receiverAddress != address(0), "User not found");
        require(msg.sender == receiverAddress, "Only the intended user can send a message");
        messages[receiverAddress] = _message;
    }

    function readMessage() external view returns (string memory) {
        return messages[msg.sender];
    }
}
