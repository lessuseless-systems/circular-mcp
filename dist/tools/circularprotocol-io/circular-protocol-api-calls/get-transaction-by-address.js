/**
 * Function to get transactions by address from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the transaction query.
 * @param {string} args.Blockchain - The blockchain to query.
 * @param {string} args.Address - The address to search transactions for.
 * @param {string} args.Start - The start date for the transaction search.
 * @param {string} args.End - The end date for the transaction search.
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the transaction query.
 */
const executeFunction = async ({ Blockchain, Address, Start, End, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetTransactionbyAddress_';
    const timestamp = new Date().toISOString(); // Current timestamp
    const data = {
        Blockchain,
        Address,
        Start,
        End,
        Version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'timestamp': timestamp // Include the formatted timestamp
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
        console.error('Error getting transactions by address:', error);
        return {
            error: `An error occurred while getting transactions: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting transactions by address from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_transaction_by_address',
            description: 'Get transactions by address from the Circular Protocol API.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to query.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The address to search transactions for.'
                    },
                    Start: {
                        type: 'string',
                        description: 'The start date for the transaction search.'
                    },
                    End: {
                        type: 'string',
                        description: 'The end date for the transaction search.'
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
