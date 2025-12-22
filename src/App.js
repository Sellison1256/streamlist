import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar from './components/NavBar';

import Login from './pages/Login';
import Discover from './pages/Discover';
import Cart from './pages/Cart';
import CreditCard from './pages/CreditCard';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
              <Route
                path="/"
                element={
                  <>
                    <NavBar />
                    <Navigate to="/discover" replace />
                  </>
                }
              />
              <Route
                path="/discover"
                element={
                  <>
                    <NavBar />
                    <Discover />
                  </>
                }
              />
              <Route
                path="/cart"
                element={
                  <>
                    <NavBar />
                    <Cart />
                  </>
                }
              />
              <Route
                path="/cards"
                element={
                  <>
                    <NavBar />
                    <CreditCard />
                  </>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}
