
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Home, Building, MapPin, Phone, Truck, Calendar as CalendarIcon2 } from 'lucide-react';
import axios from 'axios';
import { useEffect } from 'react';
import AddressModal from './AddressModal/AddressModal';


const BaseUrl = import.meta.env.VITE_BASE_URL;

const SchedulePickup = () => {


  //Address Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);


  const navigate = useNavigate();
  const [formStep, setFormStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const categories = ["Plastic", "Metal", "Paper", "E-Waste", "Glass"];
  // Form state
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    selectedAddress: "",
    category: [],
    approxWeight: "",
    photo: null,
    remark: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleDateChange = (selectedDate) => {
    if (selectedDate) {
      setFormData({ ...formData, date: selectedDate });
    }
  };
  
  const handleTimeChange = (selectedTime) => {
    setFormData({ ...formData, time: selectedTime });
  };
 
  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
  
    setFormData((prev) => ({
      ...prev,
      category: checked
        ? [...prev.category, value] // Add category when checked
        : prev.category.filter((item) => item !== value), // Remove when unchecked
    }));
  };
  
  

  const [additionalNotes, setAdditionalNotes] = useState('');

  const timeSlots = [
    '9:00 AM - 11:00 AM',
    '11:00 AM - 1:00 PM',
    '1:00 PM - 3:00 PM',
    '3:00 PM - 5:00 PM',
    '5:00 PM - 7:00 PM',
  ];


  // Address Api
  useEffect(() => {
    fetchAddresses();
  }, []);

  const [showAddress, setAddresses] = useState([]);
  const fetchAddresses = async () => {
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const response = await axios.get(
        `${BaseUrl}/address/getAllAddresses`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAddresses(response.data.addresses);
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };
  
  

  const handleNext = () => {
    if (formStep === 1) {
      if (formData.selectedAddress == '') {
        toast.error('Please fill all the required fields.');
        return;
      }
      setFormStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (formStep === 2) {
      if (!formData.date || !formData.time) {
        toast.error('Please select a date and time.');
        return;
      }
      setFormStep(3);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setFormStep(formStep - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async(e: React.FormEvent) => {
    e.preventDefault();
    console.log("Fomr");
    
    // Validate if at least one item is selected
    // const selectedItems = items.filter(item => item.checked);
    // if (selectedItems.length === 0) {
    //   toast.error('Please select at least one item for pickup.');
    //   return;
    // }

    setIsSubmitting(true);
    const orderData = {
      ...formData,
      photo: "image_url_here", // If uploading, replace this logic
    };

    console.log("Order Data", orderData);
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const response = await axios.post(
        `${BaseUrl}/order/createOrder`,
        orderData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.status === 201) {
        toast.success("Order Created Successfully!");
        setFormData({
          date: "",
          time: "",
          selectedAddress: "",
          category: [],
          approxWeight: "",
          photo: null,
          remark: "",
        });
      }
      setTimeout(() => {
        toast.success('Pickup scheduled successfully!');
        setIsSubmitting(false);
        navigate('/');
      }, 4000);

    } catch (error) {
      toast.error("Failed to Create Order. Please try again.");
      console.error("ORDER API ERROR:", error);
    }
    // Simulate API call
    
  };

  const getStepClass = (step: number) => {
    if (step === formStep) return 'bg-eco-600 text-white';
    if (step < formStep) return 'bg-eco-200 text-eco-800';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <div className="page-transition-wrapper page-enter min-h-screen pb-20">
      <Navbar />
      
      <div className="pt-32 px-6 md:px-10 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Schedule a Pickup</h1>
          <p className="text-muted-foreground">
            Complete the form below to request a recyclable waste collection
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between mb-12 max-w-sm mx-auto">
          {[1, 2, 3].map(step => (
            <div key={step} className="flex flex-col items-center">
              <div 
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors",
                  getStepClass(step)
                )}
              >
                {step}
              </div>
              <span className="text-xs mt-2 text-muted-foreground">
                {step === 1 ? 'Address' : step === 2 ? 'Schedule' : 'Items'}
              </span>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6 md:p-8 animate-fade-up">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Contact Information */}
            {formStep === 1 && (
              showAddress.length > 0 ? (
                <div className="space-y-4">
                  {showAddress.map((address) => (
                    <div 
                      key={address._id} 
                      className="flex items-start p-4 border rounded-lg shadow-sm bg-gray-50 hover:shadow-md transition-all"
                    >
                      <input 
                        type="radio" 
                        name="selectedAddress" 
                        value={address._id} 
                        checked={formData.selectedAddress === address._id} 
                        onChange={() => setFormData({ ...formData, selectedAddress: address._id })}
                      
                        className="form-radio mt-1 accent-green-600"
                      />
                      <div className="ml-3 flex flex-col w-full">
                        <div className="flex items-center space-x-2">
                          {address.label === 'home' ? (
                            <Home className="h-5 w-5 text-green-600" />
                          ) : (
                            <Building className="h-5 w-5 text-blue-600" />
                          )}
                          <p className="text-sm font-medium text-gray-800">{address.fullAddress}</p>
                        </div>

                        <p className="text-xs text-gray-600 flex items-center mt-1">
                          <MapPin className="h-4 w-4 mr-1 text-red-500" /> {address.landmark}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">Pincode: <span className="font-medium">{address.pincode}</span></p>
                      </div>
                    </div>
                  ))}
                  <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  
                    <Button
                    type='button'
                    onClick={openModal}>Add Address</Button>
                    <AddressModal 
                      isOpen={isModalOpen} 
                      onClose={closeModal} 
                    />
      
                  </div>
                </div>
                
              ) : (
                <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                  <p className="text-lg font-medium mb-6">No addresses found. Please add a new address.</p>
                  <Button
                  type='button'
                  onClick={openModal}>Add Address</Button>

                  <AddressModal 
                      isOpen={isModalOpen} 
                      onClose={closeModal} 
                    />
      
                </div>
                
              )
            )}


            {/* Step 2: Schedule */}
            {formStep === 2 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <CalendarIcon2 className="h-5 w-5 mr-2 text-eco-600" />
                  Choose Pickup Date & Time
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="date">Pickup Date</Label>
                    <div className="mt-1">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !formData.date && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.date ? format(formData.date, "PPP") : <span>Select a date</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            onSelect={handleDateChange}
                            initialFocus
                            disabled={(date) => {
                              const today = new Date();
                              return date < today || date > new Date(today.setDate(today.getDate() + 30));
                            }}
                            className="pointer-events-auto"
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="time">Preferred Time</Label>
                    <Select value={formData.time} onValueChange={handleTimeChange}>
                      <SelectTrigger className="w-full mt-1">
                        <SelectValue placeholder="Select a time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {timeSlots.map((slot) => (
                            <SelectItem key={slot} value={slot}>
                              {slot}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Items */}
            {formStep === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-xl font-semibold mb-6 flex items-center">
                  <Truck className="h-5 w-5 mr-2 text-eco-600" />
                  Items for Pickup
                </h2>
                <div>

                  <Label className="mb-3 block">Appox Weight</Label>
                  <input type="number" 
                    name="approxWeight" 
                    placeholder="Approx Weight (kg)" 
                    value={formData.approxWeight} 
                    onChange={handleInputChange} 
                    className="w-full p-2 border rounded" required />
                </div>
                <div>
                  <Label className="mb-3 block">Select items for collection</Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {categories.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <input 
                          type="checkbox" 
                          value={item} 
                          checked={formData.category.includes(item)} 
                          onChange={handleCheckboxChange}
                          className="h-4 w-4 accent-green-300" 
                        />
                        <label className="text-sm font-medium leading-none">
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                
                <div>
                  <Label >Additional Notes (Optional)</Label>
                  <textarea name="remark" 
                  placeholder="Remarks (Optional)" 
                  value={formData.remark} onChange={handleInputChange} 
                  className="w-full p-2 border rounded"></textarea>

                </div>

                Summary
                {/* <div className="mt-8 p-4 bg-eco-50 rounded-lg">
                  <h3 className="font-medium mb-3">Pickup Summary</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex">
                      <span className="w-32 text-muted-foreground">Name:</span>
                      <span className="font-medium">{name}</span>
                    </li>
                    <li className="flex">
                      <span className="w-32 text-muted-foreground">Phone:</span>
                      <span className="font-medium">{phone}</span>
                    </li>
                    <li className="flex">
                      <span className="w-32 text-muted-foreground">Address:</span>
                      <span className="font-medium">{address}</span>
                    </li>
                    <li className="flex">
                      <span className="w-32 text-muted-foreground">Date & Time:</span>
                      <span className="font-medium">
                        {date ? format(date, "PPP") : ""} {time}
                      </span>
                    </li>
                    <li className="flex">
                      <span className="w-32 text-muted-foreground">Items:</span>
                      <span className="font-medium">
                        {items
                          .filter(item => item.checked)
                          .map(item => item.label)
                          .join(", ") || "No items selected"}
                      </span>
                    </li>
                  </ul>
                </div> */}
              </div>
            )}

            <div className="flex justify-between mt-10">
              {formStep > 1 ? (
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={handleBack}
                >
                  Back
                </Button>
              ) : (
                <div></div>
              )}
              
              {formStep < 3 ? (
                <Button 
                  type="button" 
                  onClick={handleNext}
                  className="bg-eco-600 hover:bg-eco-700"
                >
                  Continue
                </Button>
              ) : (
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-eco-600 hover:bg-eco-700"
                >
                  {isSubmitting ? 'Scheduling...' : 'Schedule Pickup'}
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SchedulePickup;
