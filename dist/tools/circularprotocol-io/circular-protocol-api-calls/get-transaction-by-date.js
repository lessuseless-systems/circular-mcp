/**
 * Function to get transactions by date from the Circular Protocol API.
 *
 * @param {Object} args - Arguments for the transaction query.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.Address - The address to search transactions for.
 * @param {string} args.StartDate - The start date in YYYY:MM:DD-HH:mm:ss format.
 * @param {string} args.EndDate - The end date in YYYY:MM:DD-HH:mm:ss format.
 * @param {string} args.Version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the transaction query.
 */
const executeFunction = async ({ Blockchain, Address, StartDate, EndDate, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetTransactionbyDate_';
    const timestamp = ''; // will be provided by the user
    const requestData = {
        Blockchain,
        Address,
        StartDate,
        EndDate,
        Version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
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
        console.error('Error getting transactions by date:', error);
        return {
            error: `An error occurred while getting transactions: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting transactions by date from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_transaction_by_date',
            description: 'Get transactions by date from the Circular Protocol API.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    Address: {
                        type: 'string',
                        description: 'The address to search transactions for.'
                    },
                    StartDate: {
                        type: 'string',
                        description: 'The start date in YYYY:MM:DD-HH:mm:ss format.'
                    },
                    EndDate: {
                        type: 'string',
                        description: 'The end date in YYYY:MM:DD-HH:mm:ss format.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'Address', 'StartDate', 'EndDate', 'Version']
            }
        }
    }
};
export { apiTool };
