import { HouseIcon } from '@phosphor-icons/react/dist/ssr';
import { createBrowserRouter } from 'react-router-dom';

import { Button } from './components/shared/Button';
import { RootLayout } from './components/shared/RootLayout';

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <h1>Formulário de Simulação <Button className='h-[1500px]' variant='primary' icon={HouseIcon}>teste</Button></h1>
      },
      {
        path: '/resultado',
        element: <h1>Resultado da Simulação</h1>
      },
      {
        path: '/historico',
        element: <h1>Histórico de Simulações</h1>
      },
    ]
  }
])