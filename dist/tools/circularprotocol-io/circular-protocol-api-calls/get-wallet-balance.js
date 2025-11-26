/**
 * Function to get the wallet balance on the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the wallet balance request.
 * @param {string} args.Blockchain - The blockchain to query.
 * @param {string} args.Address - The wallet address to check.
 * @param {string} args.Asset - The asset type to check the balance for.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the wallet balance request.
 */
const executeFunction = async ({ Blockchain, Address, Asset, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetWalletBalance_';
    const requestBody = {
        Blockchain,
        Address,
        Asset,
        Version: version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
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
        console.error('Error getting wallet balance:', error);
        return {
            error: `An error occurred while getting the wallet balance: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting wallet balance on the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_wallet_balance',
            description: 'Get the balance of a wallet on a blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to query.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The wallet address to check.'
                    },
                    Asset: {
                        type: 'string',
                        description: 'The asset type to check the balance for.'
                    },
                    version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'Address', 'Asset', 'version']
            }
        }
    }
};
export { apiTool };
