import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import Logo from '../brand/Logo';
import ConnectButton from '../wallet/ConnectButton';
import { useWallet } from '../../context/WalletContext';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { connected } = useWallet();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Properties', href: '/properties' },
    { name: 'About', href: '/about' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Blog', href: '/blog' },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive ? 'text-cyan' : 'text-ink-300 hover:text-white'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="container">
        <div className="flex h-16 items-center justify-between">
          <Logo size="md" />

          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <NavLink key={item.name} to={item.href} className={linkClass} end={item.href === '/'}>
                {item.name}
              </NavLink>
            ))}
            {connected && (
              <Link to="/dashboard" className="text-sm font-medium text-ink-300 hover:text-cyan">
                Dashboard
              </Link>
            )}
            <ConnectButton goToDashboard label="Connect" />
          </div>

          <button
            type="button"
            className="text-ink-200 hover:text-cyan md:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="border-t border-white/10 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `px-2 py-3 text-base font-medium ${
                      isActive ? 'text-cyan' : 'text-ink-200 hover:text-white'
                    }`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </NavLink>
              ))}
              {connected && (
                <Link
                  to="/dashboard"
                  className="px-2 py-3 text-base font-medium text-ink-200"
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
              )}
              <div className="mt-3" onClick={() => setIsOpen(false)}>
                <ConnectButton goToDashboard label="Connect" className="w-full" />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
