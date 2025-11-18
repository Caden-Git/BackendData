export const createClient = async (clientData: any) => {
    const response = await fetch('http://localhost:5173/api/clients', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(clientData),
    });
  
    if (!response.ok) {
      throw new Error('Failed to create client');
    }
  
    return await response.json();
  };
  