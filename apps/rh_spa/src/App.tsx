/**
 * @copyright 2025 RH
 * @license Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/sonner";
import { Login } from "./components/login";
import { NewPassword } from "./components/newPassword";
import { ConfirmEmail } from "./components/confirmEmail/ConfirmEmail";
import { AuthCallback } from "./components/authCallback/AuthCallback";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { useIdleTimeout } from "./hooks/useIdleTimeout";
import { PublicLayout } from "./layouts/PublicLayout";
import { HomePage } from "./pages/public/HomePage";
import { SobrePage } from "./pages/public/SobrePage";
import { ServicosPage } from "./pages/public/ServicosPage";
import { ServicoDetalhePage } from "./pages/public/ServicoDetalhePage";
import { ContatoPage } from "./pages/public/ContatoPage";

const queryClient = new QueryClient();

const AppRoutes = () => {
  useIdleTimeout();

  return (
    <Routes>
      {/* Public routes with shared layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre" element={<SobrePage />} />
        <Route path="/servicos" element={<ServicosPage />} />
        <Route path="/servicos/:slug" element={<ServicoDetalhePage />} />
        <Route path="/contato" element={<ContatoPage />} />
      </Route>

      {/* Auth routes (no layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/new-password" element={<NewPassword />} />
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route path="/auth/callback" element={<AuthCallback />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <div>Dashboard (em construção)</div>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export const App = () => {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <MotionConfig reducedMotion="user">
          <Router>
            <AppRoutes />
            <Toaster position="top-right" richColors />
          </Router>
        </MotionConfig>
      </QueryClientProvider>
    </HelmetProvider>
  );
};
