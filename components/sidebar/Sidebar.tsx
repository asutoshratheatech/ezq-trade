import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../constants';
import { ChevronDown, Box } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
    const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
    const location = useLocation();

    const toggleMenu = (name: string) => {
        setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
    };

    return (
        <>
            <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-card text-card-foreground flex flex-col shadow-lg transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="h-16 flex items-center justify-center border-b border-border">
                    <Box className="text-primary" size={28} />
                    <h1 className="text-xl font-bold ml-2">Eazzqoute</h1>
                </div>
                <nav className="flex-1 px-4 py-4 overflow-y-auto">
                    <ul>
                        {NAV_LINKS.map((link) => (
                            <li key={link.name} className="mb-2">
                                {link.subLinks ? (
                                    <>
                                        <button
                                            onClick={() => toggleMenu(link.name)}
                                            className="w-full flex items-center justify-between text-left p-2 rounded-md hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring"
                                        >
                                            <div className="flex items-center">
                                                {link.icon}
                                                <span className="ml-3">{link.name}</span>
                                            </div>
                                            <ChevronDown size={16} className={`transition-transform ${openMenus[link.name] ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openMenus[link.name] && (
                                            <ul className="pl-6 mt-2">
                                                {link.subLinks.map((subLink) => (
                                                    <li key={subLink.name} className="mb-1">
                                                        <Link
                                                            to={subLink.path}
                                                            onClick={() => setIsOpen(false)}
                                                            className={`block p-2 rounded-md text-sm ${location.pathname === subLink.path ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
                                                        >
                                                            {subLink.name}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`flex items-center p-2 rounded-md ${location.pathname === link.path ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'}`}
                                    >
                                        {link.icon}
                                        <span className="ml-3">{link.name}</span>
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}
        </>
    );
};

export default Sidebar;
