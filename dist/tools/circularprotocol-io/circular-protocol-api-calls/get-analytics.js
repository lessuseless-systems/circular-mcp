/**
 * Function to get analytics data from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the analytics request.
 * @param {string} args.version - The version of the Circular Protocol to query.
 * @param {string} args.blockchain - The specific blockchain to get analytics for.
 * @returns {Promise<Object>} - The result of the analytics request.
 */
const executeFunction = async ({ version, blockchain }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetAnalytics_';
    const timestamp = new Date().toISOString(); // Current timestamp
    const data = {
        Blockchain: blockchain || '',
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
        console.error('Error getting analytics data:', error);
        return {
            error: `An error occurred while getting analytics data: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting analytics data from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_analytics',
            description: 'Get analytics data from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    version: {
                        type: 'string',
                        description: 'The version of the Circular Protocol to query.'
                    },
                    blockchain: {
                        type: 'string',
                        description: 'The specific blockchain to get analytics for.'
                    }
                },
                required: ['version']
            }
        }
    }
};
export { apiTool };
