/**
 * Function to get the nonce of a wallet on a blockchain.
 *
 * @param {Object} args - Arguments for the wallet nonce request.
 * @param {string} args.Blockchain - The blockchain to query.
 * @param {string} args.Address - The wallet address to get the nonce for.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the wallet nonce request.
 */
const executeFunction = async ({ Blockchain, Address, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetWalletNonce_';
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
        console.error('Error getting wallet nonce:', error);
        return {
            error: `An error occurred while getting the wallet nonce: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting the wallet nonce on a blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_wallet_nonce',
            description: 'Get the nonce of a wallet on a blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to query.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The wallet address to get the nonce for.'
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
