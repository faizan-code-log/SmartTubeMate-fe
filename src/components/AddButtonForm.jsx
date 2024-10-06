import React, { useState } from 'react';
import './css/ChannelSidebar.css';
import { Plus } from 'lucide-react'; // Using Lucide icon instead of image
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function AddButtonForm() {
  const [formData, setFormData] = useState({
    field1: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ field1: ''});
  };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({
  //     ...prev,
  //     [name]: value
  //   }));
  // };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <section className="add-button-box p-2 cursor-pointer hover:var(--light-primary)  transition-colors">
          <Plus size={24} className="text-gray-600" />
        </section>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Channel</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              name="URL"
              placeholder="Enter Channel URL"
              value={formData.field1}
              onChange={(e) => setFormData(e.target.value)}
              className="w-full"
            />
          </div>
          {/* <div className="space-y-2">
            <Input
              name="field2"
              placeholder="Field 2"
              value={formData.field2}
              onChange={handleChange}
              className="w-full"
            />
          </div> */}
          <Button type="submit" className="w-full">
            Add Channel
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}