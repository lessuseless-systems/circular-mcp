/**
 * Function to get transactions by node from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the transaction retrieval.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.NodeID - The ID of the node to query transactions from.
 * @param {string} args.Start - The start timestamp for the transaction search.
 * @param {string} args.End - The end timestamp for the transaction search.
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the transaction retrieval.
 */
const executeFunction = async ({ Blockchain, NodeID, Start, End, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetTransactionbyNode_';
    const timestamp = ''; // will be provided by the user
    const requestBody = {
        Blockchain,
        NodeID,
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
                'timestamp': timestamp // Assuming timestamp is needed in headers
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
        console.error('Error retrieving transactions by node:', error);
        return {
            error: `An error occurred while retrieving transactions: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting transactions by node from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_transaction_by_node',
            description: 'Get transactions by node from the Circular Protocol API.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    NodeID: {
                        type: 'string',
                        description: 'The ID of the node to query transactions from.'
                    },
                    Start: {
                        type: 'string',
                        description: 'The start timestamp for the transaction search.'
                    },
                    End: {
                        type: 'string',
                        description: 'The end timestamp for the transaction search.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'NodeID', 'Version']
            }
        }
    }
};
export { apiTool };
