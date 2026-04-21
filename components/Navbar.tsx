'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/episodes', label: 'Episodes' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link href="/" className="navbar-logo">
          <span className="logo-icon">☠️</span>
          <span className="logo-text">OnePiece<span className="logo-accent">Stream</span></span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="nav-links">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`nav-link ${pathname === href ? 'nav-link-active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth */}
        <div className="nav-auth">
          {user ? (
            <div className="user-menu">
              <div className="user-avatar" title={user.displayName || user.email || ''}>
                {(user.displayName || user.email || 'U')[0].toUpperCase()}
              </div>
              <span className="user-name">{user.displayName || user.email}</span>
              <button onClick={handleSignOut} className="btn-signout">
                Sign Out
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn-signin">
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
          <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
          <span className={`ham-line ${menuOpen ? 'open' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="mobile-link" onClick={() => setMenuOpen(false)}>
              {label}
            </Link>
          ))}
          {user ? (
            <button onClick={handleSignOut} className="mobile-link">Sign Out</button>
          ) : (
            <Link href="/login" className="mobile-link" onClick={() => setMenuOpen(false)}>Sign In</Link>
          )}
        </div>
      )}
    </nav>
  );
}
