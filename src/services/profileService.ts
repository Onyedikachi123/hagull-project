
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const profileService = {
  submitPersona: async (data: any, token: string) => {
    const url = `${API_BASE_URL}/user/persona`;
    
    // Debug logging
    console.log('API_BASE_URL:', API_BASE_URL);
    console.log('Full URL:', url);
    console.log('Request data:', data);
    console.log('Token present:', !!token);
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data)
      });

      console.log('Response status:', response.status);
      console.log('Response statusText:', response.statusText);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        console.error('API Error Response:', errorData);
        throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }
};