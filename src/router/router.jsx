import React from 'react'
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Properties from '../pages/Properties/Properties';
import Dashboard from '../pages/Dashboard/Dashboard';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "properties", Component: Properties },
    
    ],
  },
]);


export default router