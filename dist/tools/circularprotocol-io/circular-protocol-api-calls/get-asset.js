/**
 * Function to get an asset from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the asset retrieval.
 * @param {string} args.Blockchain - The name of the blockchain.
 * @param {string} args.AssetName - The name of the asset to retrieve.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the asset retrieval.
 */
const executeFunction = async ({ Blockchain, AssetName, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetAsset_';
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
                'timestamp': timestamp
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
        console.error('Error retrieving asset:', error);
        return {
            error: `An error occurred while retrieving the asset: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting an asset from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_asset',
            description: 'Get an asset from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The name of the blockchain.'
                    },
                    AssetName: {
                        type: 'string',
                        description: 'The name of the asset to retrieve.'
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
