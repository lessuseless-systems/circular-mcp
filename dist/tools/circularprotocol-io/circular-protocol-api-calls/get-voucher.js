/**
 * Function to get a voucher from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the voucher request.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.Code - The voucher code.
 * @param {string} args.version - The version of the API to use.
 * @returns {Promise<Object>} - The result of the voucher request.
 */
const executeFunction = async ({ Blockchain, Code, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetVoucher_';
    const timestamp = new Date().toISOString(); // Generate a timestamp
    const data = {
        Blockchain,
        Code,
        Version: version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Timestamp': timestamp // Include timestamp in headers if needed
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
        console.error('Error getting voucher:', error);
        return {
            error: `An error occurred while getting the voucher: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting a voucher from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_voucher',
            description: 'Get a voucher from the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    Code: {
                        type: 'string',
                        description: 'The voucher code.'
                    },
                    version: {
                        type: 'string',
                        description: 'The version of the API to use.'
                    }
                },
                required: ['Blockchain', 'Code', 'version']
            }
        }
    }
};
export { apiTool };
