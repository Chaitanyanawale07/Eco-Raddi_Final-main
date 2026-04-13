
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { useAuth, UserType } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { ArrowRight, Loader2, Plus, X } from "lucide-react";
import Navbar from "@/components/Navbar";

import { useDispatch } from "react-redux"
import {setSignupData} from "../slices/authSlice";
const BaseUrl = import.meta.env.VITE_BASE_URL;


const vehicleTypes = [
  "Bicycle",
  "Motorcycle",
  "Auto Rickshaw",
  "Car",
  "Mini Truck",
  "Truck",
];

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [userType, setUserType] = useState("seller");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Common fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Collector specific fields
  const [aadharNumber, setAadharNumber] = useState("");
  const [pincodes, setPincodes] = useState<string[]>([""]);
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<string[]>([]);
  const [currentVehicleType, setCurrentVehicleType] = useState("");
  
//   const { register } = useAuth();
  const { toast } = useToast();
  
  const handleAddPincode = () => {
    setPincodes([...pincodes, ""]);
  };

  const handleRemovePincode = (index: number) => {
    const newPincodes = [...pincodes];
    newPincodes.splice(index, 1);
    setPincodes(newPincodes);
  };

  const handlePincodeChange = (index: number, value: string) => {
    const newPincodes = [...pincodes];
    newPincodes[index] = value;
    setPincodes(newPincodes);
  };

  const handleAddVehicleType = () => {
    if (currentVehicleType && !selectedVehicleTypes.includes(currentVehicleType)) {
      setSelectedVehicleTypes([...selectedVehicleTypes, currentVehicleType]);
      setCurrentVehicleType("");
    }
  };

  const handleRemoveVehicleType = (type: string) => {
    setSelectedVehicleTypes(selectedVehicleTypes.filter(t => t !== type));
  };
  console.log("Signup");
  console.log({
    userType,
    firstName,
    lastName,
    email,
    phone,
    password,
    confirmPassword,
    aadharNumber,
    pincodes,
    selectedVehicleTypes,
    currentVehicleType,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!firstName || !lastName || !email || !phone) {
      toast({
        variant: "destructive",
        title: "Missing information",
        description: "Please fill in all required fields",
      });
      return;
    }
    
    
    
    if (password !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Password mismatch",
        description: "The passwords you entered don't match",
      });
      return;
    }
    
    if (userType === "collector") {
      // Remove empty pincodes
      const filteredPincodes = pincodes.filter(p => p.trim() !== "");
      
      if (!aadharNumber || filteredPincodes.length === 0 || selectedVehicleTypes.length === 0) {
        toast({
          variant: "destructive",
          title: "Missing information",
          description: "Please fill in all collector-specific fields",
        });
        return;
      }
    }
    
    setIsSubmitting(true);
    
    try {
      // Clean up empty pincodes
      const filteredPincodes = pincodes.filter(p => p.trim() !== "");
    
      const signupData = {
        firstName,
        lastName,
        email,
        phone,
        password,
        confirmPassword,
        userType,
        ...(userType === "collector" && {
          aadharNumber,
          pincodes: filteredPincodes,
          vehicleTypes: selectedVehicleTypes
        })
      };
    
      const res = await fetch(`${BaseUrl}/auth/sendotp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });
    
      const data = await res.json();
    
      if (data.error) {
        console.log(data.error);
        return;
      }

      toast({
        variant: "default",
        title: "OTP Sent Successfully",
        description: "Please check your email address.",
      });
      
      dispatch(setSignupData(signupData));
      navigate('/otp');
      console.log("Signup Data", signupData);
    
    } catch (error) {
      console.error("Signup error:", error);
      toast({
        variant: "destructive",
        title: "OTP Sent Failed",
        description: "Cheak Email Address.",
      });
    } finally {
      setIsSubmitting(false);
    }
    
  };

  return (
    <div >
      <Navbar/>
      <div className="min-h-screen flex items-center justify-center p-4 ">   
        <div className="w-full max-w-md animate-scale-in">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight mb-2">Create an Account</h1>
            <p className="text-muted-foreground">Join our scrap management platform</p>
          </div>
          
          <Card className="auth-card p-4">
            <Tabs defaultValue="seller" onValueChange={(value) => setUserType(value)}>
              <TabsList className="grid grid-cols-2 mb-6">
                <TabsTrigger value="seller">Scrap Seller</TabsTrigger>
                <TabsTrigger value="collector">Collector</TabsTrigger>
              </TabsList>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="auth-input"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="auth-input"
                      required
                    />
                  </div>
                </div>
                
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
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1234567890"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
                {userType === "seller" ? (
                  // Seller specific fields
                  <>
                    
                  </>
                ) : (
                  // Collector specific fields
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="aadharNumber">Aadhar Number</Label>
                      <Input
                        id="aadharNumber"
                        placeholder="1234 5678 9012"
                        value={aadharNumber}
                        onChange={(e) => setAadharNumber(e.target.value)}
                        className="auth-input"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Pincodes</Label>
                      {pincodes.map((pincode, index) => (
                        <div key={index} className="flex gap-2 mb-2">
                          <Input
                            placeholder="Enter pincode"
                            value={pincode}
                            onChange={(e) => handlePincodeChange(index, e.target.value)}
                            className="auth-input"
                            required
                          />
                          {pincodes.length > 1 && (
                            <Button 
                              type="button" 
                              variant="outline" 
                              size="icon"
                              onClick={() => handleRemovePincode(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-1"
                        onClick={handleAddPincode}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Pincode
                      </Button>
                    </div>
                    
                    <div className="space-y-2">
                      <Label>Vehicle Types</Label>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {selectedVehicleTypes.map((type) => (
                          <div 
                            key={type} 
                            className="flex items-center bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm"
                          >
                            {type}
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-5 w-5 ml-1"
                              onClick={() => handleRemoveVehicleType(type)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Select 
                          value={currentVehicleType} 
                          onValueChange={setCurrentVehicleType}
                        >
                          <SelectTrigger className="auth-input flex-1">
                            <SelectValue placeholder="Select vehicle type" />
                          </SelectTrigger>
                          <SelectContent>
                            {vehicleTypes
                              .filter(type => !selectedVehicleTypes.includes(type))
                              .map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))
                            }
                          </SelectContent>
                        </Select>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={handleAddVehicleType}
                          disabled={!currentVehicleType}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </>
                )}
                
                <Button 
                  type="submit" 
                  className="auth-button mt-6 w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <ArrowRight className="mr-2 h-4 w-4" />
                  )}
                  Create Account
                </Button>
              </form>
            </Tabs>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link to="/login" className="text-primary font-medium hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Signup;
