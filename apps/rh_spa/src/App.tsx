/**
 * @copyright 2025 RH
 * @license Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "framer-motion";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/sonner";
import { Login } from "./components/login";
import { Signup } from "./components/signup/Signup.component";
import { NewPassword } from "./components/newPassword";
import { ConfirmEmail } from "./components/confirmEmail/ConfirmEmail";
import { AuthCallback } from "./components/authCallback/AuthCallback";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute";
import { useIdleTimeout } from "./hooks/useIdleTimeout";
import { PublicLayout } from "./layouts/PublicLayout";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { DashboardPage } from "./pages/dashboard/DashboardPage";
import { UnderConstructionPage } from "./pages/dashboard/UnderConstructionPage";
import { HomePage } from "./pages/public/HomePage";
import { SobrePage } from "./pages/public/SobrePage";
import { ServicosPage } from "./pages/public/ServicosPage";
import { ServicoDetalhePage } from "./pages/public/ServicoDetalhePage";
import { ContatoPage } from "./pages/public/ContatoPage";
import { FaqPage } from "./pages/public/FaqPage";
import { PrivacidadePage } from "./pages/public/PrivacidadePage";
import { MentoriaPage } from "./pages/public/MentoriaPage";
import { RecolocacaoPage } from "./pages/public/RecolocacaoPage";
import { EtapasProjetoPage } from "./pages/public/EtapasProjetoPage";
import { ContratamosTalentosPage } from "./pages/public/ContratamosTalentosPage";
import { ArtigosPage } from "./pages/public/ArtigosPage";
import { ArtigoDetalhePage } from "./pages/public/ArtigoDetalhePage";
import { NotFoundPage } from "./pages/public/NotFoundPage";

const queryClient = new QueryClient();

export const AppRoutes = () => {
  useIdleTimeout();

  return (
    <Routes>
      {/* Public routes with shared layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre-nos" element={<SobrePage />} />
        <Route path="/sobre" element={<Navigate to="/sobre-nos" replace />} />
        <Route path="/servicos" element={<ServicosPage />} />
        <Route path="/servicos/:slug" element={<ServicoDetalhePage />} />
        <Route path="/mentoria-de-carreira" element={<MentoriaPage />} />
        <Route path="/em-busca-de-recolocacao" element={<RecolocacaoPage />} />
        <Route path="/em-busca-de-relocacao" element={<Navigate to="/em-busca-de-recolocacao" replace />} />
        <Route path="/para-clientes/etapas-do-projeto" element={<EtapasProjetoPage />} />
        <Route path="/para-clientes/contratamos-talentos" element={<ContratamosTalentosPage />} />
        <Route path="/artigos" element={<ArtigosPage />} />
        <Route path="/artigos/:slug" element={<ArtigoDetalhePage />} />
        <Route path="/contato" element={<ContatoPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/politica-de-privacidade" element={<PrivacidadePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Auth routes (no layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/new-password" element={<NewPassword />} />
      <Route path="/confirm-email" element={<ConfirmEmail />} />
      <Route path="/auth/callback" element={<AuthCallback />} />

      {/* Protected routes (own shell, catch-all avoids post-login 404) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="*" element={<UnderConstructionPage />} />
      </Route>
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
