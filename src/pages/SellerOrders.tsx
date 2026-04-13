
import React, { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import { Package, Calendar, MapPin, Phone, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import axios from 'axios';

const BaseUrl = import.meta.env.VITE_BASE_URL;


// Type for order
interface Order {
  id: string;
  date: string;
  address: string;
  time: string;
  items: string[];
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  collectorName?: string;
  collectorPhone?: string;
  estimatedArrival?: string;
}

const SellerOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Fetch orders (mock data for now)
  useEffect(() => {
    // In a real app, this would be an API call
    getAllOrderofSeller();
    setTimeout(() => {
      // const mockOrders: Order[] = [
            
      //   {
      //     id: '1',
      //     date: new Date().toISOString(),
      //     address: '123 Main St, Mumbai, Maharashtra',
      //     time: '9:00 AM - 11:00 AM',
      //     items: ['Newspapers', 'Magazines', 'Cardboard'],
      //     status: 'pending',
      //   },
      //   {
      //     id: '2',
      //     date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
      //     address: '456 Park Ave, Mumbai, Maharashtra',
      //     time: '1:00 PM - 3:00 PM',
      //     items: ['Plastic Bottles', 'Glass'],
      //     status: 'accepted',
      //     collectorName: 'Raj Kumar',
      //     collectorPhone: '9876543210',
      //     estimatedArrival: '2:00 PM',
      //   },
      //   {
      //     id: '3',
      //     date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
      //     address: '789 Oak St, Mumbai, Maharashtra',
      //     time: '3:00 PM - 5:00 PM',
      //     items: ['E-Waste', 'Metal Scrap'],
      //     status: 'completed',
      //     collectorName: 'Amit Singh',
      //     collectorPhone: '9988776655',
      //   },
      //   {
      //     id: '4',
      //     date: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
      //     address: '101 Pine St, Mumbai, Maharashtra',
      //     time: '11:00 AM - 1:00 PM',
      //     items: ['Newspapers', 'Glass'],
      //     status: 'cancelled',
      //   },
      // ];
      
      // setOrders(mockOrders);
      setIsLoading(false);
    }, 1000);
  }, []);

  const getAllOrderofSeller = async () => {
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const response = await axios.get(
        `${BaseUrl}/order/getorderOfSeller`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("response", response.data)
      // Ensure orders are properly mapped
      const mappedOrders = response.data.orders.map((order) => ({
        id: order._id,
        date: order.date,
        time: order.time,
        items: order.category, // Adjusted to use the correct field
        status: order.status.toLowerCase(),
        collectorName: order.scrapCollector ? `${order.scrapCollector.firstName} ${order.scrapCollector.lastName}` : undefined,
        collectorPhone: order.scrapCollector ? order.scrapCollector.phone : undefined,
        estimatedArrival: order.time || "Not Available",
        address: order.selectedAddress
          ? `${order.selectedAddress.fullAddress}, ${order.selectedAddress.landmark}, Pincode: ${order.selectedAddress.pincode}`
          : "Address not available",
      }));
      
      console.log("mappedOrders", mappedOrders);
      setOrders(mappedOrders);
    } catch (error) {
      console.error("Error fetching orders:", error);
    }
  };
  //cancel the order
  const cancelOrder = async (id: string) => {
    console.log("id", id);
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const response = await axios.post(
        `${BaseUrl}/order/cancelOrderByScrapSeller`,
        {orderId: id},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("response", response.data);
      getAllOrderofSeller();
    } catch (error) {
      console.error("Error cancelling order:", error);
    }
  };
  // Function to get status badge style
  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return { color: 'bg-amber-100 text-amber-800 border-amber-200', icon: <Clock className="h-3.5 w-3.5 mr-1" /> };
      case 'accepted':
        return { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: <CheckCircle className="h-3.5 w-3.5 mr-1" /> };
      case 'completed':
        return { color: 'bg-green-100 text-green-800 border-green-200', icon: <CheckCircle className="h-3.5 w-3.5 mr-1" /> };
      case 'cancelled':
        return { color: 'bg-red-100 text-red-800 border-red-200', icon: <AlertTriangle className="h-3.5 w-3.5 mr-1" /> };
      default:
        return { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: <Clock className="h-3.5 w-3.5 mr-1" /> };
    }
  };

  // Filter orders by status
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const acceptedOrders = orders.filter(order => order.status === 'accepted');
  const completedOrders = orders.filter(order => order.status === 'completed');
  const cancelledOrders = orders.filter(order => order.status === 'cancelled');
  
  // Function to render order cards
  const renderOrderCards = (filteredOrders: Order[]) => {
    return filteredOrders.length === 0 ? (
      <Card className="text-center py-10 glass-card">
        <CardContent>
          <Package className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3" />
          <h3 className="text-lg font-medium mb-2">No orders found</h3>
          <p className="text-muted-foreground mb-4">
            There are no orders in this category yet.
          </p>
        </CardContent>
      </Card>
    ) : (
      <div className="space-y-6 animate-fade-up">
        {filteredOrders.map((order) => {
          const statusBadge = getStatusBadge(order.status);
          return (
            <Card key={order.id} className="glass-card overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center">
                      <Package className="h-5 w-5 mr-2 text-eco-600" />
                      Order #{1}
                    </CardTitle>
                    <CardDescription>
                      Scheduled on {format(new Date(order.date), 'MMMM d, yyyy')}
                    </CardDescription>
                  </div>
                  <Badge className={cn("capitalize flex items-center", statusBadge.color)}>
                    {statusBadge.icon}
                    {order.status}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground mt-0.5" />
                      <div>
                        <span className="text-sm font-medium block">Address</span>
                        <span className="text-sm text-muted-foreground">{order.address}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Calendar className="h-4 w-4 mr-2 text-muted-foreground mt-0.5" />
                      <div>
                        <span className="text-sm font-medium block">Pickup Window</span>
                        <span className="text-sm text-muted-foreground">
                          {format(new Date(order.date), 'MMMM d, yyyy')}, {order.time}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {(order.status === 'accepted' || order.status === 'completed') && (
                    <div className="space-y-2">
                      <div className="flex items-start">
                        <Phone className="h-4 w-4 mr-2 text-muted-foreground mt-0.5" />
                        <div>
                          <span className="text-sm font-medium block">Collector</span>
                          <span className="text-sm text-muted-foreground">
                            {order.collectorName} - {order.collectorPhone}
                          </span>
                        </div>
                      </div>
                      
                      {order.status === 'accepted' && order.estimatedArrival && (
                        <div className="flex items-start">
                          <Clock className="h-4 w-4 mr-2 text-muted-foreground mt-0.5" />
                          <div>
                            <span className="text-sm font-medium block">Estimated Arrival</span>
                            <span className="text-sm text-muted-foreground">
                              {order.estimatedArrival} today
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Items</h4>
                  <div className="flex flex-wrap gap-2">
                    {order.items.map((item, index) => (
                      <Badge key={index} variant="secondary" className="bg-eco-50 text-eco-800">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                {order.status === 'pending' && (
                  <div className="flex justify-end pt-2">
                    <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => cancelOrder(order.id)}>
                      Cancel Pickup
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };
  
  return (
    <div className="page-transition-wrapper page-enter min-h-screen pb-20">
      <Navbar />
      
      <div className="pt-32 px-6 md:px-10 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">My Orders</h1>
          <p className="text-muted-foreground">
            Track and manage your pickup requests
          </p>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-eco-600"></div>
          </div>
        ) : orders.length === 0 ? (
          <Card className="text-center py-16 glass-card">
            <CardContent>
              <Package className="mx-auto h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-medium mb-2">No orders yet</h3>
              <p className="text-muted-foreground mb-6">
                You haven't scheduled any pickups yet. Schedule your first pickup now!
              </p>
              <Button 
                className="bg-eco-600 hover:bg-eco-700"
                asChild
              >
                <a href="/schedule">Schedule Pickup</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="all">All ({orders.length})</TabsTrigger>
              <TabsTrigger value="pending">Pending ({pendingOrders.length})</TabsTrigger>
              <TabsTrigger value="accepted">Accepted ({acceptedOrders.length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({completedOrders.length})</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled ({cancelledOrders.length})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-2">
              {renderOrderCards(orders)}
            </TabsContent>
            
            <TabsContent value="pending" className="mt-2">
              {renderOrderCards(pendingOrders)}
            </TabsContent>
            
            <TabsContent value="accepted" className="mt-2">
              {renderOrderCards(acceptedOrders)}
            </TabsContent>
            
            <TabsContent value="completed" className="mt-2">
              {renderOrderCards(completedOrders)}
            </TabsContent>
            
            <TabsContent value="cancelled" className="mt-2">
              {renderOrderCards(cancelledOrders)}
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default SellerOrders;
