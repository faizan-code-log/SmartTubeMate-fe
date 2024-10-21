import React, { useState } from 'react';
import './css/ChannelSidebar.css';
import ApiManager from '../ApiManager/ApiManager';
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
import { fetchChannels } from './ChannelSidebar';
import { useDispatch } from 'react-redux';

// https://www.youtube.com/c/BBCNews/videos
// https://www.youtube.com/c/DawnNewsEnglish/videos

export default function AddButtonForm() {
  const [channelUrl, setchannelUrl] = useState('');
  const [inProcess, setInProcess] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!channelUrl || channelUrl.trim() === '') {
      alert('Channel URL cannot be empty');
      return;
    }
    setInProcess(true);
    console.log('Submitted channel URL:', channelUrl);
    var tempUrl = channelUrl;
    await ApiManager.addChannel(tempUrl)
    setchannelUrl('');
    setInProcess(false);
    await fetchChannels(dispatch);
  };

  const handleInputChange = (event) => {
    setchannelUrl(event.target.value);
  };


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
              value={channelUrl}
              onChange={handleInputChange}
              className="w-full"
              disabled={inProcess}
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
          <Button type="submit" className="w-full" disabled={inProcess}>
            {inProcess ? 'Adding Channel...' : 'Add Channel'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}