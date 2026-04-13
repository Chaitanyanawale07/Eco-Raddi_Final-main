
import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import PickupCard, { PickupType } from '@/components/PickupCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Search, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BaseUrl = import.meta.env.VITE_BASE_URL; // If using Vite

// Sample data
const mockPickups: PickupType[] = [
  {
    id: '1',
    name: 'John Doe',
    phone: '+1 (555) 123-4567',
    address: '123 Green St, Eco City, 12345',
    date: 'May 15, 2023',
    time: '9:00 AM - 11:00 AM',
    items: ['Newspapers', 'Cardboard'],
    status: 'pending'
  },
  {
    id: '2',
    name: 'Jane Smith',
    phone: '+1 (555) 987-6543',
    address: '456 Recycle Ave, Eco City, 12345',
    date: 'May 16, 2023',
    time: '1:00 PM - 3:00 PM',
    items: ['Plastic Bottles', 'Glass', 'Metal Scrap'],
    status: 'pending'
  },
  {
    id: '3',
    name: 'Robert Johnson',
    phone: '+1 (555) 345-6789',
    address: '789 Compost Ln, Eco City, 12345',
    date: 'May 14, 2023',
    time: '3:00 PM - 5:00 PM',
    items: ['E-Waste', 'Magazines'],
    status: 'accepted'
  },
  {
    id: '4',
    name: 'Emily Wilson',
    phone: '+1 (555) 234-5678',
    address: '321 Sustainable Dr, Eco City, 12345',
    date: 'May 13, 2023',
    time: '11:00 AM - 1:00 PM',
    items: ['Cardboard', 'Plastic Bottles', 'Newspapers'],
    status: 'completed'
  },
  {
    id: '5',
    name: 'Michael Brown',
    phone: '+1 (555) 876-5432',
    address: '567 Green Blvd, Eco City, 12345',
    date: 'May 17, 2023',
    time: '5:00 PM - 7:00 PM',
    items: ['Metal Scrap', 'E-Waste'],
    status: 'pending'
  }
];

const CollectorDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [pickups, setPickups] = useState<PickupType[]>([]);
  const [filteredPickups, setFilteredPickups] = useState<PickupType[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [activeTab, setActiveTab] = useState('pending');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = JSON.parse(localStorage.getItem("token") || "null");
        if (!token) {
          toast.error("Authentication token not found.");
          return;
        }

        const responsePicode = await axios.get(
          `${BaseUrl}/order/getOrdersByPincode`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("responsePicode", responsePicode.data.orders);
        const responseCollector = await axios.get(
          `${BaseUrl}/order/getAllOrdersOfScrapCollector`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("responseCollector", responseCollector.data.orders);
        // Ensure data exists and merge arrays properly
        const ordersByPincode = responsePicode.data.orders || [];
        const ordersByCollector = responseCollector.data.orders || [];
        const response = [...ordersByPincode, ...ordersByCollector];


        const mappedOrders = response.map((order) => ({
          id: order._id,
          name:`${order.scrapSeller.firstName} ${order.scrapSeller.lastName}`,
          phone: order.scrapSeller.phone,
          address: `${order.selectedAddress.fullAddress} ${order.selectedAddress.landmark} ${order.selectedAddress.pincode} `,
          date: order.date, // Format the date correctly
          time: order.time,
          items: order.category,
          status: order.status.toLowerCase()
        }));
        
        setPickups(mappedOrders);
        setFilteredPickups(mappedOrders);
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("Failed to fetch orders. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, []);

  useEffect(() => {
    let filtered = pickups.filter((pickup) => {
      const matchesSearch = pickup.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pickup.address.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDate = date 
        ? pickup.date === format(date, 'MMMM d, yyyy')
        : true;
      
      const matchesStatus = activeTab === 'all' ? true : pickup.status === activeTab;
      
      return matchesSearch && matchesDate && matchesStatus;
    });
    
    setFilteredPickups(filtered);
  }, [searchTerm, date, activeTab, pickups]);

 
  const handleAcceptPickup = async(id: string) => {
    console.log("id", id);
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const response = await axios.post(
        `${BaseUrl}/order/acceptOrder`,
        {orderId: id},
        { headers: { Authorization: `Bearer ${token}` } }
      );
     
    } catch (error) {
      console.error("Error cancelling order:", error);
    }
    
    setPickups(pickups.map(pickup => 
      pickup.id === id ? { ...pickup, status: 'accepted' } : pickup
    ));
    
    // Update filtered pickups as well
    setFilteredPickups(filteredPickups.map(pickup => 
      pickup.id === id ? { ...pickup, status: 'accepted' } : pickup
    ));
  };

  const handleCompletePickup = (id: string) => {
    setPickups(pickups.map(pickup => 
      pickup.id === id ? { ...pickup, status: 'completed' } : pickup
    ));
    
    // Update filtered pickups as well
    setFilteredPickups(filteredPickups.map(pickup => 
      pickup.id === id ? { ...pickup, status: 'completed' } : pickup
    ));
    
  };



  return (
    <div className="page-transition-wrapper page-enter min-h-screen pb-20">
      <Navbar />
      
      <div className="pt-32 px-6 md:px-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold mb-2">Collector Dashboard</h1>
            <p className="text-muted-foreground">
              Manage and respond to pickup requests
            </p>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <div className="glass-card rounded-full px-3 py-1 text-sm border border-eco-200">
              <MapPin className="h-3 w-3 inline mr-1 text-eco-600" />
              <span>Eco City</span>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                setIsLoggedIn(false);
                toast.info('Logged out successfully.');
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>
        
        <div className="glass-card rounded-2xl p-6 md:p-8 mb-8 animate-fade-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or address"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            
            <div>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Filter by date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(date) => {
                      setDate(date);
                      if (!date) {
                        toast.info('Date filter cleared');
                      }
                    }}
                    initialFocus
                    className="pointer-events-auto"
                  />
                  {date && (
                    <div className="p-3 border-t border-border">
                      <Button 
                        variant="ghost" 
                        className="w-full justify-center text-sm"
                        onClick={() => {
                          setDate(undefined);
                          toast.info('Date filter cleared');
                        }}
                      >
                        Clear Date
                      </Button>
                    </div>
                  )}
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="animate-fade-up">
          <TabsList className="mb-6">
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="accepted">Accepted</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="all">All Pickups</TabsTrigger>
          </TabsList>
          
          <TabsContent value="pending" className="space-y-4">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-pulse">Loading pending pickups...</div>
              </div>
            ) : filteredPickups.filter(p => p.status === 'pending').length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredPickups
                  .filter(pickup => pickup.status === 'pending')
                  .map(pickup => (
                    <PickupCard
                      key={pickup.id}
                      pickup={pickup}
                      isCollector={true}
                      onAccept={handleAcceptPickup}
                    />
                  ))
                }
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No pending pickups found.
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="accepted" className="space-y-4">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-pulse">Loading accepted pickups...</div>
              </div>
            ) : filteredPickups.filter(p => p.status === 'accepted').length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredPickups
                  .filter(pickup => pickup.status === 'accepted')
                  .map(pickup => (
                    <PickupCard
                      key={pickup.id}
                      pickup={pickup}
                      isCollector={true}
                      onComplete={handleCompletePickup}
                    />
                  ))
                }
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No accepted pickups found.
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="completed" className="space-y-4">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-pulse">Loading completed pickups...</div>
              </div>
            ) : filteredPickups.filter(p => p.status === 'completed').length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredPickups
                  .filter(pickup => pickup.status === 'completed')
                  .map(pickup => (
                    <PickupCard
                      key={pickup.id}
                      pickup={pickup}
                      isCollector={true}
                    />
                  ))
                }
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No completed pickups found.
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="all" className="space-y-4">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-pulse">Loading all pickups...</div>
              </div>
            ) : filteredPickups.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredPickups.map(pickup => (
                  <PickupCard
                    key={pickup.id}
                    pickup={pickup}
                    isCollector={true}
                    onAccept={pickup.status === 'pending' ? handleAcceptPickup : undefined}
                    onComplete={pickup.status === 'accepted' ? handleCompletePickup : undefined}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No pickups found matching your filters.
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default CollectorDashboard;
