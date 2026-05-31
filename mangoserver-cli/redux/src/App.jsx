import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';

const SimplePage = lazy(() => import('./components/SimplePage').then(module => ({ default: module.SimplePage })));

export const App = () => (
  <Provider store={store}>
    <BrowserRouter>
      <Suspense fallback={<div>Loading Page...</div>}>
        <Routes>
          <Route path="/" element={<SimplePage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  </Provider>
);