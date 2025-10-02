const Dashboard = () => {
    const [transactions, setTransactions] = React.useState([]);
    const [report, setReport] = React.useState(null);

    React.useEffect(() => {
        fetchTransactions();
        fetchReport();
    }, []);

    const fetchTransactions = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8080/transactions', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                setTransactions(data.transactions);
            }
        } catch (error) {
            console.error('Failed to fetch transactions:', error);
        }
    };

    const fetchReport = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('http://localhost:8080/reports', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            const data = await response.json();
            if (response.ok) {
                setReport(data.report);
            }
        } catch (error) {
            console.error('Failed to fetch report:', error);
        }
    };

    const handleTransactionAdded = () => {
        fetchTransactions();
        fetchReport();
    };

    return (
        <div className="space-y-8">
            <TransactionForm onTransactionAdded={handleTransactionAdded} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Transactions</h2>
                    <TransactionList 
                        transactions={transactions}
                        onTransactionDeleted={handleTransactionAdded}
                    />
                </div>
                
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Report</h2>
                    <Report report={report} />
                </div>
            </div>
        </div>
    );
};