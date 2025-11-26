import { z } from "zod";
export const toolName = "get_blockchains";
export const toolDescription = "Get the list of blockchains from the Circular Protocol API.";
export const toolParameters = {};
export const execute = async () => {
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
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(data, null, 2)
                }
            ]
        };
    }
    catch (error) {
        console.error('Error getting blockchains:', error);
        return {
            content: [
                {
                    type: "text",
                    text: `Error: ${error instanceof Error ? error.message : JSON.stringify(error)}`
                }
            ],
            isError: true
        };
    }
};
