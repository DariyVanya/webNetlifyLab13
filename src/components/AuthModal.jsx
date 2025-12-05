import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const MODES = {
  login: {
    title: 'Увійти',
    actionLabel: 'Увійти',
    helper: 'Ще не маєте акаунта?',
    helperAction: 'Створити',
    toggleTo: 'register',
  },
  register: {
    title: 'Реєстрація',
    actionLabel: 'Зареєструватися',
    helper: 'Уже маєте акаунт?',
    helperAction: 'Увійти',
    toggleTo: 'login',
  },
};

function AuthModal({ mode = 'login', isOpen, onClose, onToggleMode }) {
  const { login, register } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', name: '' });
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (isOpen) {
      setForm({ email: '', password: '', name: '' });
      setMessage('');
      setStatus('idle');
    }
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const currentMode = MODES[mode];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const email = form.email.trim();
    const password = form.password.trim();

    if (!email || !password) {
      setMessage('Заповніть email та пароль');
      setStatus('idle');
      return;
    }

    const result =
      mode === 'login'
        ? login(email, password)
        : register(email, password, form.name.trim());

    if (!result.success) {
      setMessage(result.message);
      setStatus('idle');
      return;
    }

    setMessage('');
    setStatus('success');
    onClose();
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="badge badge-primary mb-2">{currentMode.title}</p>
            <h3 className="font-bold text-lg">Traffic Lights Auth</h3>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={onClose}>
            ✕
          </button>
        </div>

        <form className="space-y-3" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text">Ім’я (необовʼязково)</span>
              </div>
              <input
                type="text"
                className="input input-bordered w-full"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Іван Петренко"
              />
            </label>
          )}

          <label className="form-control w-full">
            <div className="label">
              <span className="label-text">Email</span>
            </div>
            <input
              type="email"
              className="input input-bordered w-full"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
              placeholder="demo@traffic.app"
              required
            />
          </label>

          <label className="form-control w-full">
            <div className="label">
              <span className="label-text">Пароль</span>
            </div>
            <input
              type="password"
              className="input input-bordered w-full"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
              placeholder="******"
              required
              minLength={4}
            />
          </label>

          {message && (
            <div className="alert alert-warning py-2 px-3 text-sm">
              <span>{message}</span>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Опрацювання...' : currentMode.actionLabel}
          </button>
        </form>

        <div className="divider my-2">або</div>
        <div className="flex items-center justify-between">
          <span className="text-sm opacity-80">{currentMode.helper}</span>
          <button
            className="btn btn-link btn-sm"
            onClick={() => onToggleMode(currentMode.toggleTo)}
          >
            {currentMode.helperAction}
          </button>
        </div>
      </div>
      <div className="modal-backdrop bg-black/40" onClick={onClose} />
    </div>
  );
}

export default AuthModal;

