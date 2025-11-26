/**
 * Function to get the list of assets from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the asset list request.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the asset list request.
 */
const executeFunction = async ({ version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetAssetList_';
    const timestamp = new Date().toISOString(); // Generate a timestamp
    const requestBody = {
        Blockchain: "",
        Version: version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'timestamp': timestamp // Include the timestamp in the headers if needed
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
        console.error('Error getting asset list:', error);
        return {
            error: `An error occurred while getting the asset list: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting the asset list from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_asset_list',
            description: 'Get the list of assets from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['version']
            }
        }
    }
};
export { apiTool };
