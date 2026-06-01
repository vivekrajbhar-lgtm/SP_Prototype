import React, { useState } from 'react';

interface LoginProps {
    onLogin: (status: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (userId === 'v' && password === 'v') {
            onLogin(true);
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
            <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-8 space-y-6 border border-slate-200 dark:border-slate-700">
                {/* Header with Credence Analytics style branding */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-bold">
                        <span className="text-blue-700 dark:text-blue-500">Credence</span>{' '}
                        <span className="text-green-600 dark:text-green-400">Analytics</span>
                    </h1>
                    <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300">Sign in</h2>
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </span>
                                <input
                                    id="userId"
                                    name="userId"
                                    type="text"
                                    required
                                    placeholder="User name"
                                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white dark:bg-slate-700 dark:text-white"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </span>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="Password"
                                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white dark:bg-slate-700 dark:text-white"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-start">
                        <div className="text-sm">
                            <a href="#" className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 hover:underline">
                                Forgot Password?
                            </a>
                        </div>
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 p-2 rounded">
                            {error}
                        </div>
                    )}

                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            Sign in
                        </button>
                    </div>
                </form>

                {/* Footer with SP Module branding */}
                <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-center text-sm text-slate-600 dark:text-slate-400 mb-3">Powered By</p>
                    <div className="flex items-center justify-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-sm">SP</span>
                            </div>
                            <span className="text-lg font-semibold">
                                <span className="text-blue-700 dark:text-blue-400">SP</span>
                                <span className="text-green-600 dark:text-green-400">Module</span>
                            </span>
                        </div>
                        <div className="w-px h-8 bg-slate-300 dark:bg-slate-600"></div>
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-700 to-green-600 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-xs">CA</span>
                            </div>
                            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                credence<span className="text-green-600 dark:text-green-400">analytics</span>
                            </span>
                        </div>
                    </div>
                    <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-4">
                        All Rights Reserved | <span className="font-semibold">Version</span> <span className="text-blue-600 dark:text-blue-400">6.0</span>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
