const TransactionForm = ({ onTransactionAdded }) => {
    const [amount, setAmount] = React.useState('');
    const [type, setType] = React.useState('expense');
    const [description, setDescription] = React.useState('');

    const handleSubmit = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8080/transactions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    amount: parseFloat(amount),
                    type,
                    description,
                }),
            });

            if (response.ok) {
                setAmount('');
                setDescription('');
                onTransactionAdded();
            }
        } catch (error) {
            console.error('Failed to add transaction:', error);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Add Transaction</h2>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Amount
                    </label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="mt-1 w-full px-4 py-2 border rounded-md"
                        placeholder="0.00"
                        step="0.01"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Type
                    </label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="mt-1 w-full px-4 py-2 border rounded-md"
                    >
                        <option value="expense">Expense</option>
                        <option value="income">Income</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">
                        Description
                    </label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="mt-1 w-full px-4 py-2 border rounded-md"
                        placeholder="Enter description"
                    />
                </div>

                <button
                    onClick={handleSubmit}
                    className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                    Add Transaction
                </button>
            </div>
        </div>
    );
};