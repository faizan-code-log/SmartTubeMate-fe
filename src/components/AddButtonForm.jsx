import React, { useState } from 'react';
import './css/ChannelSidebar.css';
import ApiManager from '../ApiManager/ApiManager';
import { Plus, Youtube, Link, Sparkles, Loader2 } from 'lucide-react';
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

export default function AddButtonForm() {
  const [channelUrl, setchannelUrl] = useState('');
  const [inProcess, setInProcess] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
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
        <div 
          className="add-channel-card"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="add-channel-content">
            <div className="add-channel-icon">
              <Plus size={18} className={`add-icon ${isHovered ? 'rotated' : ''}`} />
            </div>
            <div className="add-channel-text">
              <span className="add-title">Add</span>
              <span className="add-subtitle">Connect YouTube</span>
            </div>
          </div>
          <div className="add-channel-glow"></div>
        </div>
      </DialogTrigger>
      <DialogContent className="modern-dialog">
        <DialogHeader className="modern-dialog-header">
          <div className="dialog-icon">
            <Sparkles size={24} className="text-purple-500" />
          </div>
          <DialogTitle className="modern-dialog-title">Add New Channel</DialogTitle>
          <p className="dialog-description">
            Connect a YouTube channel to start getting AI-powered insights and summaries
          </p>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="add-channel-form">
          <div className="input-group">
            <label className="input-label">
              <Link size={16} className="label-icon" />
              YouTube Channel URL
            </label>
            <Input
              name="URL"
              placeholder="https://www.youtube.com/c/ChannelName/videos"
              value={channelUrl}
              onChange={handleInputChange}
              className="modern-input"
              disabled={inProcess}
            />
            <p className="input-hint">
              Paste the complete YouTube channel URL here
            </p>
          </div>
          <Button 
            type="submit" 
            className="modern-submit-button" 
            disabled={inProcess}
          >
            {inProcess ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Adding Channel...
              </>
            ) : (
              <>
                <Plus size={16} />
                Add Channel
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}