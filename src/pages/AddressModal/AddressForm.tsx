import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Home, Briefcase } from 'lucide-react';
import axios from 'axios';

const BaseUrl = import.meta.env.VITE_BASE_URL;

interface AddressFormProps {
  onClose: () => void;
}

const AddressForm: React.FC<AddressFormProps> = ({ onClose }) => {
  const [addressType, setAddressType] = useState<string>("home");
  const [fullAddress, setFullAddress] = useState<string>("");
  const [landmark, setLandmark] = useState<string>("");
  const [pincode, setPincode] = useState<string>("");
  
  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!fullAddress.trim()) {
      toast.error("Please enter your full address");
      return;
    }
    
    if (!pincode.trim()) {
      toast.error("Please enter your pincode");
      return;
    }
    
    // Form submission successful
    toast.success("Address saved successfully");
    console.log({
      addressType,
      fullAddress,
      landmark,
      pincode
    });
    
    try{
        const token = JSON.parse(localStorage.getItem("token"));
        const data={
            label: addressType,
            fullAddress: fullAddress,
            landmark: landmark,
            pincode: pincode
        }

        const response  = await axios.post(
            `${BaseUrl}/address/addAddress`, 
            data, 
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        //Refresh hole page
        window.location.reload();
        console.log(response);
    }
    catch(e){
        toast.error("Please enter valid data");
    }
    // Close the modal
    onClose();
  };
  
  return (
    <form className="space-y-6">
      <div className="form-field-animation">
        <RadioGroup 
          value={addressType} 
          onValueChange={setAddressType}
          className="flex space-x-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="home" id="home" className="border-2" />
            <Label 
              htmlFor="home" 
              className="flex items-center space-x-1 cursor-pointer text-base font-medium"
            >
              <Home size={18} />
              <span>Home</span>
            </Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="business" id="business" className="border-2" />
            <Label 
              htmlFor="business" 
              className="flex items-center space-x-1 cursor-pointer text-base font-medium"
            >
              <Briefcase size={18} />
              <span>Business</span>
            </Label>
          </div>
        </RadioGroup>
      </div>
      
      <div className="form-field-animation">
        <Label htmlFor="fullAddress" className="text-sm font-medium">
          Full Address
        </Label>
        <Textarea
          id="fullAddress"
          placeholder="Enter your complete address"
          value={fullAddress}
          onChange={(e) => setFullAddress(e.target.value)}
          className="mt-1.5 min-h-24 resize-none transition-all duration-200 focus:ring-2 focus:ring-offset-1"
        />
      </div>
      
      <div className="form-field-animation">
        <Label htmlFor="landmark" className="text-sm font-medium">
          Landmark (Optional)
        </Label>
        <Input
          id="landmark"
          placeholder="Any nearby landmark"
          value={landmark}
          onChange={(e) => setLandmark(e.target.value)}
          className="mt-1.5 transition-all duration-200 focus:ring-2 focus:ring-offset-1"
        />
      </div>
      
      <div className="form-field-animation">
        <Label htmlFor="pincode" className="text-sm font-medium">
          Pincode
        </Label>
        <Input
          id="pincode"
          placeholder="Enter pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          className="mt-1.5 transition-all duration-200 focus:ring-2 focus:ring-offset-1"
        />
      </div>
      
      <div className="flex space-x-4 pt-4 form-field-animation justify-center">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          onClick={handleSubmit}
        >
          Save Address
        </Button>
      </div>
    </form>
  );
};

export default AddressForm;
