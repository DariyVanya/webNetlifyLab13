
import React, { useMemo, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AuthModal from './AuthModal';

const navLinkClass = ({ isActive }) =>
  `btn btn-ghost btn-sm rounded-full font-medium ${
    isActive ? 'btn-active text-primary' : 'text-base-content'
  }`;

function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const [activeModal, setActiveModal] = useState(null);

  const userLabel = useMemo(() => {
    if (!user) return '';
    return user.name || user.email;
  }, [user]);

  return (
    <>
      <header className="bg-base-100/80 backdrop-blur border-b border-base-200 shadow-sm">
        <div className="navbar container mx-auto">
          <div className="flex-1">
            <span className="text-xl font-bold text-primary">Traffic Lights</span>
          </div>
          <nav className="flex gap-2 items-center">
            <NavLink to="/" end className={navLinkClass}>
              Головна
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/horizontal" className={navLinkClass}>
                  Горизонтальний
                </NavLink>
                <NavLink to="/vertical" className={navLinkClass}>
                  Вертикальний
                </NavLink>
              </>
            ) : (
              <>
                <button
                  className={`${navLinkClass({ isActive: false })} btn-disabled opacity-70`}
                  onClick={() => setActiveModal('login')}
                >
                  Горизонтальний
                </button>
                <button
                  className={`${navLinkClass({ isActive: false })} btn-disabled opacity-70`}
                  onClick={() => setActiveModal('login')}
                >
                  Вертикальний
                </button>
              </>
            )}
            {!isAuthenticated ? (
              <div className="flex gap-2 ml-4">
                <button className="btn btn-outline btn-sm" onClick={() => setActiveModal('login')}>
                  Увійти
                </button>
                <button className="btn btn-primary btn-sm" onClick={() => setActiveModal('register')}>
                  Реєстрація
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3 ml-4">
                <div className="badge badge-primary badge-outline px-3 py-2">
                  {userLabel}
                  {user?.role === 'admin' && <span className="ml-1 text-xs opacity-80">· admin</span>}
                </div>
                <button className="btn btn-ghost btn-sm" onClick={logout}>
                  Вийти
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      <AuthModal
        mode={activeModal || 'login'}
        isOpen={Boolean(activeModal)}
        onClose={() => setActiveModal(null)}
        onToggleMode={(mode) => setActiveModal(mode)}
      />
    </>
  );
}

export default Header;