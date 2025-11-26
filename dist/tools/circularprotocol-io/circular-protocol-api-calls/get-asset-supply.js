/**
 * Function to get the supply of an asset from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the asset supply request.
 * @param {string} args.Blockchain - The name of the blockchain.
 * @param {string} args.AssetName - The name of the asset.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the asset supply request.
 */
const executeFunction = async ({ Blockchain, AssetName, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetAssetSupply_';
    const timestamp = new Date().toISOString(); // Current timestamp
    const data = {
        Blockchain,
        AssetName,
        Version: version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Timestamp': timestamp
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
        console.error('Error getting asset supply:', error);
        return {
            error: `An error occurred while getting asset supply: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting asset supply from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_asset_supply',
            description: 'Get the supply of an asset from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The name of the blockchain.'
                    },
                    AssetName: {
                        type: 'string',
                        description: 'The name of the asset.'
                    },
                    version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'AssetName', 'version']
            }
        }
    }
};
export { apiTool };
