import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Index from "./pages/Index";
import SchedulePickup from "./pages/SchedulePickup";
import CollectorDashboard from "./pages/CollectorDashboard";
import SellerOrders from "./pages/SellerOrders";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import VerifyEmail from "./pages/VerifyEmail";

import {jwtDecode} from "jwt-decode";
import { set } from "date-fns";

const queryClient = new QueryClient();

const App = () => {
  // Get token and role from Redux
  const { token } = useSelector((state: any) => state.auth);
  // if(token not presemt)
  
  const [role, setRole] = useState<string | null>(null);
  console.log("Token", token);

  console.log("Role", role);

  useEffect(() => {
    if (token) {
      const decodedToken: any = jwtDecode(token);
      setRole(decodedToken.role);
    }
  }, [token]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            {(role !== null || token === null) &&
              <>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/otp" element={<VerifyEmail />} />

                {/* Protected Routes Based on Role */}
                {role === "ScrapCollector" ? (
                  <Route path="/dashboard" element={<CollectorDashboard />} />
                ) : (
                  <Route path="/dashboard" element={<Navigate to="/login" />} />
                )}

                {role === "ScrapSeller" ? (
                  <>
                    <Route path="/schedule" element={<SchedulePickup />} />
                    <Route path="/my-orders" element={<SellerOrders />} />
                  </>
                ) : (
                  <>
                    <Route path="/schedule" element={<Navigate to="/login" />} />
                    <Route path="/my-orders" element={<Navigate to="/login" />} />
                  </>
                )}

                {/* 404 Page */}
                <Route path="*" element={<NotFound />} />
              </>
            }
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
