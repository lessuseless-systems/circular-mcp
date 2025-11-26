/**
 * Function to get a wallet from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the wallet retrieval.
 * @param {string} args.Blockchain - The blockchain to query.
 * @param {string} args.Address - The address of the wallet.
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the wallet retrieval.
 */
const executeFunction = async ({ Blockchain, Address, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetWallet_';
    const data = {
        Blockchain,
        Address,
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
        console.error('Error getting wallet:', error);
        return {
            error: `An error occurred while getting the wallet: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting a wallet from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_wallet',
            description: 'Get a wallet from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to query.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The address of the wallet.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'Address', 'Version']
            }
        }
    }
};
export { apiTool };
