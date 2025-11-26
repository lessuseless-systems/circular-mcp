/**
 * Function to get a transaction by its ID from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the transaction retrieval.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.ID - The transaction ID to search for.
 * @param {string} args.Start - The start date for the search (optional).
 * @param {string} args.End - The end date for the search (optional).
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the transaction search.
 */
const executeFunction = async ({ Blockchain, ID, Start = '', End = '', Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetTransactionbyID_';
    const timestamp = ''; // will be provided by the user
    const data = {
        Blockchain,
        ID,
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
                'timestamp': timestamp // Include timestamp if necessary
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
        console.error('Error retrieving transaction:', error);
        return {
            error: `An error occurred while retrieving the transaction: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting a transaction by ID from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_transaction_by_id',
            description: 'Get a transaction by its ID from the Circular Protocol API.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    ID: {
                        type: 'string',
                        description: 'The transaction ID to search for.'
                    },
                    Start: {
                        type: 'string',
                        description: 'The start date for the search.'
                    },
                    End: {
                        type: 'string',
                        description: 'The end date for the search.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'ID', 'Version']
            }
        }
    }
};
export { apiTool };
