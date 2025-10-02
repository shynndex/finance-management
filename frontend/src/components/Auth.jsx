const Auth = ({ onLogin }) => {
    const [isRegister, setIsRegister] = React.useState(false);
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');

    const handleSubmit = async () => {
        try {
            const endpoint = isRegister ? '/register' : '/login';
            const response = await fetch(`http://localhost:8080${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            if (response.ok && data.token) {
                onLogin(data.token);
            } else {
                alert(data.error || 'Authentication failed');
            }
        } catch (error) {
            alert('Network error');
        }
    };

    const handleGoogleLogin = () => {
        window.location.href = 'http://localhost:8080/auth/google';
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full px-6 py-8 bg-white shadow-md rounded-lg">
                <h2 className="text-2xl font-bold text-center mb-8">
                    {isRegister ? 'Register' : 'Login'}
                </h2>

                <div className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border rounded-md"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-md"
                    />
                    <button
                        onClick={handleSubmit}
                        className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                        {isRegister ? 'Register' : 'Login'}
                    </button>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or</span>
                        </div>
                    </div>

                    <button
                        onClick={handleGoogleLogin}
                        className="w-full py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                        Continue with Google
                    </button>

                    <div className="text-center">
                        <button
                            onClick={() => setIsRegister(!isRegister)}
                            className="text-blue-600 hover:text-blue-800"
                        >
                            {isRegister 
                                ? 'Already have an account? Login' 
                                : 'Need an account? Register'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};