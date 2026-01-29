// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract GuestBook {
    // Event emitted when a message is created
    event NewMessage(address indexed sender, string message, uint256 timestamp);

    struct Message {
        address sender;
        string message;
        uint256 timestamp;
    }

    Message[] public messages;

    // Function to add a message to the guest book
    function writeMessage(string memory _message) public {
        // Validation: message not empty
        require(bytes(_message).length > 0, "Message cannot be empty");

        // Add to storage
        messages.push(Message(msg.sender, _message, block.timestamp));

        // Emit event for off-chain indexing (Subject to Supabase sync)
        emit NewMessage(msg.sender, _message, block.timestamp);
    }

    // Function to get total message count
    function getTotalMessages() public view returns (uint256) {
        return messages.length;
    }
    
    // Function to get last N messages (simple pagination helper)
    function getLastMessages(uint256 n) public view returns (Message[] memory) {
        uint256 total = messages.length;
        if (n > total) {
            n = total;
        }
        
        Message[] memory lastMessages = new Message[](n);
        for (uint256 i = 0; i < n; i++) {
            lastMessages[i] = messages[total - 1 - i];
        }
        return lastMessages;
    }
}
