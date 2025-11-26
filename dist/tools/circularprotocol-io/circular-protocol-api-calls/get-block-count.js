/**
 * Function to retrieve the blockchain block height from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the block height retrieval.
 * @param {string} args.version - The version of the Circular Protocol to query.
 * @returns {Promise<Object>} - The result of the block height retrieval.
 */
const executeFunction = async ({ version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetBlockHeight_';
    const requestBody = {
        Blockchain: '',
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
        console.error('Error retrieving block height:', error);
        return {
            error: `An error occurred while retrieving block height: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for retrieving the blockchain block height from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_block_count',
            description: 'Retrieve the blockchain block height.',
            parameters: {
                type: 'object',
                properties: {
                    version: {
                        type: 'string',
                        description: 'The version of the Circular Protocol to query.'
                    }
                },
                required: ['version']
            }
        }
    }
};
export { apiTool };
