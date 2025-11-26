/**
 * Function to call a smart contract on the Circular Protocol.
 *
 * @param {Object} args - Arguments for the contract call.
 * @param {string} args.Blockchain - The blockchain to interact with.
 * @param {string} args.From - The owner's address.
 * @param {string} args.Address - The contract address.
 * @param {string} args.Request - The request data in HEX format.
 * @param {string} args.Version - The version of the API.
 * @returns {Promise<Object>} - The result of the contract call.
 */
const executeFunction = async ({ Blockchain, From, Address, Request, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_CallContract_';
    const timestamp = new Date().toISOString(); // formatted timestamp
    const payload = {
        Blockchain,
        From,
        Timestamp: timestamp,
        Address,
        Request,
        Version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        // Check if the response was successful
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(JSON.stringify(errorData));
        }
        // Parse and return the response data
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.error('Error calling contract:', error);
        return {
            error: `An error occurred while calling the contract: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for calling a smart contract on the Circular Protocol.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'call_contract',
            description: 'Call a smart contract function on the Circular Protocol.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to interact with.'
                    },
                    From: {
                        type: 'string',
                        description: 'The owner\'s address.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The contract address.'
                    },
                    Request: {
                        type: 'string',
                        description: 'The request data in HEX format.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the API.'
                    }
                },
                required: ['Blockchain', 'From', 'Address', 'Request', 'Version']
            }
        }
    }
};
export { apiTool };
