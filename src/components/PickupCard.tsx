
import React, { useState } from 'react';
import { MapPin, Calendar, Phone, Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export type PickupType = {
  id: string;
  name: string;
  phone: string;
  address: string;
  date: string;
  time: string;
  items: string[];
  status: 'pending' | 'accepted' | 'completed';
};

interface PickupCardProps {
  pickup: PickupType;
  isCollector?: boolean;
  onAccept?: (id: string) => void;
  onComplete?: (id: string) => void;
}

const PickupCard = ({ pickup, isCollector = false, onAccept, onComplete }: PickupCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAccept = () => {
    setIsLoading(true);
    setTimeout(() => {
      onAccept?.(pickup.id);
      toast.success('Pickup accepted successfully!');
      setIsLoading(false);
    }, 800);
  };

  const handleComplete = () => {
    setIsLoading(true);
    setTimeout(() => {
      onComplete?.(pickup.id);
      toast.success('Pickup marked as completed!');
      setIsLoading(false);
    }, 800);
  };

  const getStatusColor = (status: PickupType['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'accepted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div 
      className={cn(
        'glass-card rounded-2xl p-6 transition-all duration-300 animate-fade-up',
        isExpanded ? 'ring-2 ring-eco-300' : 'hover:shadow-md',
      )}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-medium">{pickup.name}</h3>
            <Badge className={cn('capitalize', getStatusColor(pickup.status))}>
              {pickup.status}
            </Badge>
          </div>
          <div className="flex items-center mt-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-1 text-eco-500" />
            <span className="line-clamp-1">{pickup.address}</span>
          </div>
        </div>
        <div className="flex items-center text-sm font-medium">
          <Calendar className="h-4 w-4 mr-1 text-eco-500" />
          <span>{pickup.date}, {pickup.time}</span>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-4 animate-fade-in">
          <div className="flex items-center space-x-2 text-sm">
            <Phone className="h-4 w-4 text-eco-500" />
            <span>{pickup.phone}</span>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2">Items for collection:</h4>
            <div className="flex flex-wrap gap-2">
              {pickup.items.map((item, index) => (
                <Badge key={index} variant="secondary" className="bg-eco-50 text-eco-800">
                  <Trash className="h-3 w-3 mr-1" />
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          {isCollector && (
            <div className="flex justify-end gap-3 mt-4 pt-3 border-t">
              {pickup.status === 'pending' && (
                <Button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAccept();
                  }}
                  disabled={isLoading}
                  className="bg-eco-600 hover:bg-eco-700"
                >
                  Accept Pickup
                </Button>
              )}
              
              {pickup.status === 'accepted' && (
                <Button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleComplete();
                  }}
                  disabled={isLoading}
                  className="bg-eco-600 hover:bg-eco-700"
                >
                  Mark as Completed
                </Button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default PickupCard;
