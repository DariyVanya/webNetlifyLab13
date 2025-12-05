import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Home() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const authRequired = location.state?.authRequired;

  return (
    <div className="space-y-6">
      {authRequired && !isAuthenticated && (
        <div className="alert alert-warning shadow-lg">
          <div>
            <span className="font-semibold">Авторизація потрібна.</span>
            <span>Увійдіть або зареєструйтеся через кнопки у верхньому меню.</span>
          </div>
        </div>
      )}
      <div className="hero bg-base-200 rounded-2xl border border-base-300 shadow-inner">
        <div className="hero-content flex-col lg:flex-row-reverse gap-8">
          <div className="text-center lg:text-left">
            <p className="badge badge-primary">Лабораторна робота</p>
            <h1 className="text-4xl font-bold mt-2">Тема: DaisyUI + Context API</h1>
            <p className="py-4 text-lg text-base-content/80">
              Перенесено попередній проєкт зі світлофорами та стилізовано за допомогою Tailwind CSS і DaisyUI.
              Використовуйте навігацію, щоб переглянути горизонтальний та вертикальний світлофори, а також статистику їх станів.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-outline">React Router</span>
              <span className="badge badge-outline">Context API</span>
              <span className="badge badge-outline">DaisyUI</span>
              <span className="badge badge-outline">motion</span>
            </div>
          </div>
          <div className="card bg-base-100 shadow-xl w-full max-w-sm">
            <div className="card-body">
              <h2 className="card-title">Інструкція</h2>
              <ul className="list-disc pl-4 space-y-1 text-left">
                <li>Виберіть тип світлофора в меню.</li>
                <li>Натискайте на колір, щоб змінити стан.</li>
                <li>Статистика оновлюється автоматично.</li>
              </ul>
              <div className="divider my-2" />
              <p className="text-sm opacity-80">Демо-акаунти для входу:</p>
              <ul className="list-disc pl-4 text-sm space-y-1">
                <li>
                  demo@traffic.app / <span className="font-mono">demo123</span>
                </li>
                <li>
                  admin@traffic.app / <span className="font-mono">admin123</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;