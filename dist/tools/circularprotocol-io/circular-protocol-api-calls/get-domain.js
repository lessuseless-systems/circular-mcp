/**
 * Function to get the domain from the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the domain retrieval.
 * @param {string} args.Blockchain - The blockchain identifier.
 * @param {string} args.Domain - The domain to resolve.
 * @param {string} args.version - The version of the API.
 * @returns {Promise<Object>} - The result of the domain retrieval.
 */
const executeFunction = async ({ Blockchain, Domain, version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_ResolveDomain_';
    const timestamp = new Date().toISOString(); // Current timestamp
    const data = {
        Blockchain,
        Domain,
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
        console.error('Error retrieving domain:', error);
        return {
            error: `An error occurred while retrieving the domain: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for getting the domain from the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'get_domain',
            description: 'Get the domain from a blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain identifier.'
                    },
                    Domain: {
                        type: 'string',
                        description: 'The domain to resolve.'
                    },
                    version: {
                        type: 'string',
                        description: 'The version of the API.'
                    }
                },
                required: ['Blockchain', 'Domain', 'version']
            }
        }
    }
};
export { apiTool };
