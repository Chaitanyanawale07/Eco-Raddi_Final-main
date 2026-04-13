import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import { ArrowRight, Loader2 } from "lucide-react";
import { useDispatch } from "react-redux";
import { setToken } from "../slices/authSlice";
import Navbar from "@/components/Navbar";
const BaseUrl = import.meta.env.VITE_BASE_URL; // If using Vite


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState("ScrapSeller");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { toast } = useToast();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    if (!email.trim() || !password.trim()) {
      toast({
        variant: "destructive",
        title: "Invalid input",
        description: "Please enter both email and password",
      });
      return;
    }
  
    setIsSubmitting(true);
    
 
    try {
      const response = await fetch(`${BaseUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          accountType: userType,
          email,
          password,
        }),
      });
  
      if (!response.ok) {
        throw new Error("Login failed");
      }
  
      const data = await response.json(); // Parse JSON response correctly
  
      toast({
        title: "Login Successful",
        description: "You have successfully logged in.",
      });
  
      dispatch(setToken(data.token));
      localStorage.setItem("token", JSON.stringify(data.token));
      // console.log(data);
  
      if(userType === "ScrapSeller")navigate("/schedule");
      else navigate("/dashboard"); // colletor dashboard
      
    } catch (error) {
      console.error("LOGIN API ERROR:", error);
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Please check your role, email, and password.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return (
    <div className="page-transition-wrapper page-enter min-h-screen pb-20">
      <Navbar />
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-scale-in">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to your account</p>
        </div>
        
        <Card className="auth-card p-4">
          <Tabs defaultValue="ScrapSeller" onValueChange={(value) => setUserType(value)}>
            <TabsList className="grid grid-cols-2 mb-6">
              <TabsTrigger value="ScrapSeller">Scrap Seller</TabsTrigger>
              <TabsTrigger value="ScrapCollector">Scrap Collector</TabsTrigger>
            </TabsList>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
              </div>
              
              <Button 
                type="submit" 
                className="auth-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ArrowRight className="mr-2 h-4 w-4" />
                )}
                Sign In
              </Button>
            </form>
          </Tabs>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary font-medium hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </div>
    </div>
  );
};

export default Login;