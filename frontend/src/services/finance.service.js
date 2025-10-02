// API service for transactions and reports
const API_URL = 'http://localhost:8080';

export const financeService = {
    // Transaction methods
    getTransactions: async () => {
        const response = await fetch(`${API_URL}/transactions`, {
            headers: getAuthHeader(),
        });
        return handleResponse(response);
    },

    createTransaction: async (transaction) => {
        const response = await fetch(`${API_URL}/transactions`, {
            method: 'POST',
            headers: {
                ...getAuthHeader(),
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(transaction),
        });
        return handleResponse(response);
    },

    deleteTransaction: async (id) => {
        const response = await fetch(`${API_URL}/transactions/${id}`, {
            method: 'DELETE',
            headers: getAuthHeader(),
        });
        return handleResponse(response);
    },

    // Report methods
    getReport: async () => {
        const response = await fetch(`${API_URL}/reports`, {
            headers: getAuthHeader(),
        });
        return handleResponse(response);
    },
};

// Helper functions
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return {
        'Authorization': `Bearer ${token}`,
    };
};

const handleResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
    }
    return data;
};