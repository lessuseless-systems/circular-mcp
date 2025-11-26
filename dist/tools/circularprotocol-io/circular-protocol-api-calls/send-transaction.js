/**
 * Function to send a transaction to the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the transaction.
 * @param {string} args.ID - The ID of the transaction.
 * @param {string} args.From - The sender's address.
 * @param {string} args.To - The recipient's address.
 * @param {string} args.Payload - The transaction payload.
 * @param {string} args.Nonce - The transaction nonce.
 * @param {string} args.Signature - The transaction signature.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.Type - The type of transaction.
 * @param {string} args.Version - The version of the transaction.
 * @returns {Promise<Object>} - The result of the transaction submission.
 */
const executeFunction = async ({ ID, From, To, Payload, Nonce, Signature, Blockchain, Type, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_AddTransaction_';
    const timestamp = new Date().toISOString(); // Format timestamp as needed
    const data = {
        ID,
        From,
        To,
        Timestamp: timestamp,
        Payload,
        Nonce,
        Signature,
        Blockchain,
        Type,
        Version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        // Check if the response was successful
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(JSON.stringify(errorData));
        }
        // Parse and return the response data
        const responseData = await response.json();
        return responseData;
    }
    catch (error) {
        console.error('Error sending transaction:', error);
        return {
            error: `An error occurred while sending the transaction: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for sending transactions to the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'send_transaction',
            description: 'Send a transaction to the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    ID: {
                        type: 'string',
                        description: 'The ID of the transaction.'
                    },
                    From: {
                        type: 'string',
                        description: 'The sender\'s address.'
                    },
                    To: {
                        type: 'string',
                        description: 'The recipient\'s address.'
                    },
                    Payload: {
                        type: 'string',
                        description: 'The transaction payload.'
                    },
                    Nonce: {
                        type: 'string',
                        description: 'The transaction nonce.'
                    },
                    Signature: {
                        type: 'string',
                        description: 'The transaction signature.'
                    },
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    Type: {
                        type: 'string',
                        description: 'The type of transaction.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the transaction.'
                    }
                },
                required: ['ID', 'From', 'To', 'Payload', 'Nonce', 'Signature', 'Blockchain', 'Type', 'Version']
            }
        }
    }
};
export { apiTool };
