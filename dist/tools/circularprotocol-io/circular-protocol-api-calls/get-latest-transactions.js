/**
 * Function to get the latest transactions for a wallet on a blockchain.
 *
 * @param {Object} args - Arguments for the transaction request.
 * @param {string} args.Blockchain - The blockchain for which to get the latest transactions.
 * @param {string} args.Address - The wallet address to query.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the transaction request.
 */
const executeFunction = async ({ Blockchain, Address, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetLatestTransactions_';
    const data = {
        Blockchain,
        Address,
        Version: version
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
        console.error('Error getting latest transactions:', error);
        return {
            error: `An error occurred while getting the latest transactions: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting the latest transactions on the Circular Protocol.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_latest_transactions',
            description: 'Get the latest transactions for a wallet on a blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain for which to get the latest transactions.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The wallet address to query.'
                    },
                    version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'Address', 'version']
            }
        }
    }
};
export { apiTool };
