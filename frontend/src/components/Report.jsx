const Report = ({ report }) => {
    if (!report) {
        return <div>Loading report...</div>;
    }

    const data = [
        { name: 'Income', value: report.totalIncome },
        { name: 'Expense', value: report.totalExpense },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 rounded">
                    <div className="text-sm text-green-600">Total Income</div>
                    <div className="text-xl font-semibold">
                        ${report.totalIncome.toFixed(2)}
                    </div>
                </div>
                
                <div className="p-4 bg-red-50 rounded">
                    <div className="text-sm text-red-600">Total Expense</div>
                    <div className="text-xl font-semibold">
                        ${report.totalExpense.toFixed(2)}
                    </div>
                </div>
            </div>

            <div className="p-4 bg-blue-50 rounded">
                <div className="text-sm text-blue-600">Balance</div>
                <div className="text-xl font-semibold">
                    ${report.balance.toFixed(2)}
                </div>
            </div>

            <div className="h-64">
                <Recharts.BarChart width={400} height={250} data={data}>
                    <Recharts.Bar dataKey="value" fill="#4F46E5" />
                    <Recharts.XAxis dataKey="name" />
                    <Recharts.YAxis />
                    <Recharts.Tooltip />
                </Recharts.BarChart>
            </div>
        </div>
    );
};