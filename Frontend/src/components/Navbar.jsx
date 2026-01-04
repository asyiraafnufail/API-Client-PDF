import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileText, LogOut, LayoutDashboard, Home, Book } from 'lucide-react';

const Navbar = () => {
    const [user, setUser] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <FileText className="text-white" size={18} />
                        </div>
                        <span className="font-bold text-xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                            PDF<span className="text-blue-500">Converter</span>
                        </span>
                    </Link>

                    {/* Setup Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <NavLink to="/" icon={Home} active={isActive('/')}>Home</NavLink>
                        <NavLink to="/docs" icon={Book} active={isActive('/docs')}>Docs</NavLink>
                        {user ? (
                            <>
                                <NavLink to="/dashboard" icon={LayoutDashboard} active={isActive('/dashboard')}>Dashboard</NavLink>
                                <div className="h-6 w-px bg-white/10 mx-2" />
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-slate-400">Hi, {user.name.split(' ')[0]}</span>
                                    <button
                                        onClick={handleLogout}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
                                    >
                                        <LogOut size={16} /> Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-3 ml-4">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">
                                    Login
                                </Link>
                                <Link to="/register" className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg shadow-blue-500/25">
                                    Get API Key
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, children, icon: Icon, active }) => (
    <Link
        to={to}
        className={`flex items-center gap-2 text-sm font-medium transition-colors ${active
                ? 'text-blue-400'
                : 'text-slate-400 hover:text-white'
            }`}
    >
        {Icon && <Icon size={16} />}
        {children}
    </Link>
);

export default Navbar;
