import React from 'react';
import { X } from 'lucide-react';
import { createPortal } from 'react-dom';
import './css/ConfirmationDialog.css';

const ConfirmationDialog = ({ isOpen, onClose, onConfirm, title, message, confirmText = "Yes", cancelText = "No" }) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const dialogContent = (
    <>
      {/* Overlay */}
      <div className="confirmation-overlay" onClick={handleCancel} />
      
      {/* Dialog */}
      <div className="confirmation-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="confirmation-header">
          <h3 className="confirmation-title">{title}</h3>
          <button className="confirmation-close" onClick={handleCancel}>
            <X size={20} />
          </button>
        </div>
        
        <div className="confirmation-body">
          <p className="confirmation-message">{message}</p>
        </div>
        
        <div className="confirmation-footer">
          <button className="confirmation-button cancel-button" onClick={handleCancel}>
            {cancelText}
          </button>
          <button className="confirmation-button confirm-button" onClick={handleConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(dialogContent, document.body);
};

export default ConfirmationDialog;

