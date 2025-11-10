import { createBrowserRouter } from 'react-router-dom';

import Layout from '../Layout/Layout.jsX';
import Home from '../pages/home';
import Login from '../pages/login';
import Register from '../pages/register';
import Logout from '../pages/logout';

export const router = createBrowserRouter([
    {
        element: <Layout />,
        children:[
{
    path: '/',
    element: <Home/>
  },
  {
    path: '/login',
    element: <Login/>
  },
  {
    path: '/register',
    element: <Register/>
  },
  {
    path: '/logout',
    element: <Logout/>
  },
  {
    path: '*',
    element: <p>not found </p>
  },
]
    },
  
  
]);
