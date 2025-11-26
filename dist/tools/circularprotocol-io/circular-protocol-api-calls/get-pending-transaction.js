/**
 * Function to get pending transactions from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the pending transaction request.
 * @param {string} args.Blockchain - The blockchain identifier (optional).
 * @param {string} args.ID - The transaction ID (optional).
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the pending transaction request.
 */
const executeFunction = async ({ Blockchain = '', ID = '', version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetPendingTransaction_';
    const timestamp = new Date().toISOString(); // Current timestamp
    const requestBody = JSON.stringify({
        Blockchain,
        ID,
        Version: version
    });
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Timestamp': timestamp
            },
            body: requestBody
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
        console.error('Error getting pending transactions:', error);
        return {
            error: `An error occurred while getting pending transactions: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting pending transactions from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_pending_transaction',
            description: 'Get pending transactions from the Circular Protocol API.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier (optional).'
                    },
                    ID: {
                        type: 'string',
                        description: 'The transaction ID (optional).'
                    },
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
