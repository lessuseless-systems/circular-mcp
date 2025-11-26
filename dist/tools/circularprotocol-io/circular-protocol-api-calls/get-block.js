/**
 * Function to get a block from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the block retrieval.
 * @param {string} args.Blockchain - The name of the blockchain.
 * @param {string} args.BlockNumber - The block number to retrieve.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the block retrieval.
 */
const executeFunction = async ({ Blockchain, BlockNumber, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetBlock_';
    const timestamp = new Date().toISOString(); // Current timestamp
    const data = {
        Blockchain,
        BlockNumber,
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
        console.error('Error retrieving block:', error);
        return {
            error: `An error occurred while retrieving the block: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for retrieving a block from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_block',
            description: 'Retrieve a block from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The name of the blockchain.'
                    },
                    BlockNumber: {
                        type: 'string',
                        description: 'The block number to retrieve.'
                    },
                    version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'BlockNumber', 'version']
            }
        }
    }
};
export { apiTool };
