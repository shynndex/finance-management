const App = () => {
    const [isAuthenticated, setIsAuthenticated] = React.useState(false);
    const [user, setUser] = React.useState(null);

    React.useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsAuthenticated(true);
            // TODO: Fetch user data
        }
    }, []);

    const handleLogin = (token) => {
        localStorage.setItem('token', token);
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsAuthenticated(false);
        setUser(null);
    };

    if (!isAuthenticated) {
        return <Auth onLogin={handleLogin} />;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                    <h1 className="text-xl font-semibold">Personal Finance Manager</h1>
                    <button 
                        onClick={handleLogout}
                        className="px-4 py-2 text-sm text-red-600 hover:text-red-800"
                    >
                        Logout
                    </button>
                </div>
            </nav>
            
            <main className="max-w-7xl mx-auto px-4 py-8">
                <Dashboard />
            </main>
        </div>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));