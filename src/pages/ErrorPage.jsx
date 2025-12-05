import React from 'react';
import { useRouteError } from 'react-router-dom';

function ErrorPage() {

  const error = useRouteError();
  console.error(error);

  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center py-10">
      <div className="alert alert-error max-w-xl">
        <div>
          <span className="text-lg font-semibold">Сталася помилка</span>
          <p className="text-sm opacity-80">{error.statusText || error.message}</p>
        </div>
      </div>
      <a className="btn btn-primary" href="/">Повернутися на головну</a>
    </div>
  );
}

export default ErrorPage;