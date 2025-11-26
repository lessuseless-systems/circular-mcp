/**
 * Function to retrieve all blocks in a specified range from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the block range retrieval.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.Start - The starting block number.
 * @param {string} args.End - The ending block number.
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the block range retrieval.
 */
const executeFunction = async ({ Blockchain, Start, End, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetBlockRange_';
    const timestamp = new Date().toISOString(); // Optional timestamp for the request
    const data = {
        Blockchain,
        Start,
        End,
        Version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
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
        console.error('Error retrieving block range:', error);
        return {
            error: `An error occurred while retrieving the block range: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for retrieving block range from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_block_range',
            description: 'Retrieve all blocks in a specified range from the Circular Protocol API.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    Start: {
                        type: 'string',
                        description: 'The starting block number.'
                    },
                    End: {
                        type: 'string',
                        description: 'The ending block number.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'Start', 'End', 'Version']
            }
        }
    }
};
export { apiTool };
