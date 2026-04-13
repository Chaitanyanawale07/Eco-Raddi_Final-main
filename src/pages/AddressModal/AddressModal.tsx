import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import AddressForm from './AddressForm';
import { Dialog, DialogContent, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddressModal: React.FC<AddressModalProps> = ({ isOpen, onClose }) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto p-6 modal-animation-content">
        {/* Add DialogTitle for accessibility */}
        <DialogTitle>
          <VisuallyHidden>Address Form</VisuallyHidden>
        </DialogTitle>
        
        {/* Close Button (Optional) */}
        <DialogClose className="absolute top-4 right-4">
          <X size={20} />
        </DialogClose>

        <AddressForm onClose={onClose} />
      </DialogContent>
    </Dialog>
  );
};

export default AddressModal;

