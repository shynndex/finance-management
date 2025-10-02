const TransactionList = ({ transactions, onTransactionDeleted }) => {
    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`http://localhost:8080/transactions/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            
            if (response.ok) {
                onTransactionDeleted();
            }
        } catch (error) {
            console.error('Failed to delete transaction:', error);
        }
    };

    return (
        <div className="space-y-4">
            {transactions.map((transaction) => (
                <div 
                    key={transaction.id}
                    className="flex justify-between items-center p-4 bg-gray-50 rounded"
                >
                    <div>
                        <div className="font-medium">{transaction.description}</div>
                        <div className={`text-sm ${
                            transaction.type === 'income' 
                                ? 'text-green-600' 
                                : 'text-red-600'
                        }`}>
                            {transaction.type === 'income' ? '+' : '-'}
                            ${Math.abs(transaction.amount).toFixed(2)}
                        </div>
                    </div>
                    <button
                        onClick={() => handleDelete(transaction.id)}
                        className="text-red-600 hover:text-red-800"
                    >
                        Delete
                    </button>
                </div>
            ))}
            {transactions.length === 0 && (
                <div className="text-center text-gray-500">
                    No transactions yet
                </div>
            )}
        </div>
    );
};