/**
 * Function to check if a wallet exists on a specific blockchain.
 *
 * @param {Object} args - Arguments for the wallet check.
 * @param {string} args.Blockchain - The blockchain to check the wallet on.
 * @param {string} args.Address - The wallet address to check.
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the wallet check.
 */
const executeFunction = async ({ Blockchain, Address, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_CheckWallet_';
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
        console.error('Error checking wallet:', error);
        return {
            error: `An error occurred while checking the wallet: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for checking wallets on the Circular Protocol.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'check_wallet',
            description: 'Check if a wallet exists on a specific blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to check the wallet on.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The wallet address to check.'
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
