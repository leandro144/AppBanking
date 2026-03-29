import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "@/shared/components/layout/AppLayout";
import { ProtectedRoute } from "@/shared/components/layout/ProtectedRoute";
import { Skeleton } from "@/shared/components/ui/Skeleton";

const LoginForm = lazy(() =>
  import("@/features/auth/components/LoginForm").then((m) => ({ default: m.LoginForm }))
);
const DashboardPage = lazy(() =>
  import("@/features/dashboard/components/DashboardPage").then((m) => ({ default: m.DashboardPage }))
);
const TransferPage = lazy(() =>
  import("@/features/transfer/components/TransferPage").then((m) => ({ default: m.TransferPage }))
);
const ExtractPage = lazy(() =>
  import("@/features/extract/components/ExtractPage").then((m) => ({ default: m.ExtractPage }))
);
const SettingsPage = lazy(() =>
  import("@/features/settings/components/SettingsPage").then((m) => ({ default: m.SettingsPage }))
);

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-6 w-full">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full rounded-2xl" />
      <div className="grid grid-cols-2 gap-4">
        <Skeleton className="h-24 rounded-xl" />
        <Skeleton className="h-24 rounded-xl" />
      </div>
      <Skeleton className="h-64 w-full rounded-2xl" />
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/login" element={<LoginForm />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/transfer" element={<TransferPage />} />
            <Route path="/extract" element={<ExtractPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}
