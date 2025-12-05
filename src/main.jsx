
import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

import App from './App'; 
import Home from './pages/Home'; 
import ErrorPage from './pages/ErrorPage'; 
import VerticalTrafficLight from './pages/VerticalTrafficLight';
import HorizontalTrafficLight from './pages/HorizontalTrafficLight';
import ProtectedRoute from './components/ProtectedRoute';

import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />, 
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'vertical',
        element: (
          <ProtectedRoute>
            <VerticalTrafficLight />
          </ProtectedRoute>
        ),
      },
      {
        path: 'horizontal',
        element: (
          <ProtectedRoute>
            <HorizontalTrafficLight />
          </ProtectedRoute>
        ),
      },

    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);