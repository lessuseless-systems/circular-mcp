/**
 * Function to get the list of blockchains from the Circular Protocol API.
 *
 * @returns {Promise<Object>} - The response from the API containing the list of blockchains.
 */
const executeFunction = async () => {
  const url = 'https://nag.circularlabs.io/NAG.php?cep=Circular_GetBlockchains_';
  const timestamp = ''; // will be provided by the user
  try {
    // Set up headers for the request
    const headers = {
      'Content-Type': 'application/json',
      'Timestamp': timestamp
    };

    // Perform the fetch request
    const response = await fetch(url, {
      method: 'POST',
      headers
    });

    // Check if the response was successful
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(JSON.stringify(errorData));
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting blockchains:', error);
    return {
      error: `An error occurred while getting blockchains: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for getting blockchains from the Circular Protocol API.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'get_blockchains',
      description: 'Get the list of blockchains from the Circular Protocol API.',
      parameters: {
        type: 'object',
        properties: {},
        required: []
      }
    }
  }
};

export { apiTool };