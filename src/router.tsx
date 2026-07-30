import { createBrowserRouter } from 'react-router-dom';

import { RootLayout } from '@/components/shared/RootLayout/RootLayout';

import { HomePage } from './pages/HomePage';
import { SimulationFormPage } from './pages/SimulationFormPage';
import { SimulationHistoryPage } from './pages/SimulationHistoryPage';
import { SimulationResultsPage } from './pages/SimulationResultsPage';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />
      },
      {
        path: '/simulacao',
        element: <SimulationFormPage />
      },
      {
        path: '/resultado/:id',
        element: <SimulationResultsPage />
      },
      {
        path: '/historico',
        element: <SimulationHistoryPage />
      },
    ]
  }
])