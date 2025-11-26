/**
 * Function to test a contract on the Circular Blockchain.
 *
 * @param {Object} args - Arguments for the contract test.
 * @param {string} args.Blockchain - The blockchain to be used for the contract test.
 * @param {string} args.From - The address from which the transaction is initiated.
 * @param {string} args.Project - The project associated with the contract.
 * @param {string} args.Version - The version of the contract.
 * @returns {Promise<Object>} - The result of the contract test.
 */
const executeFunction = async ({ Blockchain, From, Project, Version }) => {
    const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_TestContract_';
    const timestamp = new Date().toISOString(); // Generate timestamp in ISO format
    const payload = {
        Blockchain,
        From,
        Timestamp: timestamp,
        Project,
        Version
    };
    try {
        // Perform the fetch request
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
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
        console.error('Error testing contract:', error);
        return {
            error: `An error occurred while testing the contract: ${error instanceof Error ? error.message : JSON.stringify(error)}`
        };
    }
};
/**
 * Tool configuration for testing a contract on the Circular Blockchain.
 * @type {Object}
 */
const apiTool = {
    function: executeFunction,
    definition: {
        type: 'function',
        function: {
            name: 'test_contract',
            description: 'Test a contract on the Circular Blockchain.',
            parameters: {
                type: 'object',
                properties: {
                    Blockchain: {
                        type: 'string',
                        description: 'The blockchain to be used for the contract test.'
                    },
                    From: {
                        type: 'string',
                        description: 'The address from which the transaction is initiated.'
                    },
                    Project: {
                        type: 'string',
                        description: 'The project associated with the contract.'
                    },
                    Version: {
                        type: 'string',
                        description: 'The version of the contract.'
                    }
                },
                required: ['Blockchain', 'From', 'Project', 'Version']
            }
        }
    }
};
export { apiTool };
