import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";

import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import DashboardLayout from "./components/layout/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

// Lazy-load dashboard pages to keep the login bundle lean
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Patients = lazy(() => import("./pages/Patients"));
const PatientNew = lazy(() => import("./pages/PatientNew"));
const PatientEdit = lazy(() => import("./pages/PatientEdit"));
const PatientDetail = lazy(() => import("./pages/PatientDetail"));
const Sessions = lazy(() => import("./pages/Sessions"));
const SessionNew = lazy(() => import("./pages/SessionNew"));
const SessionDetail = lazy(() => import("./pages/SessionDetail"));
const SessionEdit = lazy(() => import("./pages/SessionEdit"));
const Applications = lazy(() => import("./pages/Applications"));
const VrDevices = lazy(() => import("./pages/VrDevices"));
const Reports = lazy(() => import("./pages/Reports"));
const Personnel = lazy(() => import("./pages/Personnel"));
const Organisations = lazy(() => import("./pages/Organisations"));

const queryClient = new QueryClient();

const PageFallback = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-primary/30 border-t-primary" aria-label="Chargement" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<Suspense fallback={<PageFallback />}><Dashboard /></Suspense>} />
            <Route path="/patients" element={<Suspense fallback={<PageFallback />}><Patients /></Suspense>} />
            <Route path="/patients/new" element={<Suspense fallback={<PageFallback />}><PatientNew /></Suspense>} />
            <Route path="/patients/:id" element={<Suspense fallback={<PageFallback />}><PatientDetail /></Suspense>} />
            <Route path="/patients/:id/edit" element={<Suspense fallback={<PageFallback />}><PatientEdit /></Suspense>} />
            <Route path="/sessions" element={<Suspense fallback={<PageFallback />}><Sessions /></Suspense>} />
            <Route path="/sessions/new" element={<Suspense fallback={<PageFallback />}><SessionNew /></Suspense>} />
            <Route path="/sessions/:id" element={<Suspense fallback={<PageFallback />}><SessionDetail /></Suspense>} />
            <Route path="/sessions/:id/edit" element={<Suspense fallback={<PageFallback />}><SessionEdit /></Suspense>} />
            <Route path="/applications" element={<Suspense fallback={<PageFallback />}><Applications /></Suspense>} />
            <Route path="/vr-devices" element={<Suspense fallback={<PageFallback />}><VrDevices /></Suspense>} />
            <Route path="/reports" element={<Suspense fallback={<PageFallback />}><Reports /></Suspense>} />
            <Route path="/personnel" element={<Suspense fallback={<PageFallback />}><Personnel /></Suspense>} />
            <Route path="/organisations" element={<Suspense fallback={<PageFallback />}><Organisations /></Suspense>} />
          </Route>

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
