import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { IoCloseSharp } from "react-icons/io5"

export default function ModalStory({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        backgroundImage:'linear-gradient(Lavender, #fdfff5,Ivory)',
        padding: '20px',
        borderRadius: '8px'
      }}>
        {children}
        <button style ={{borderRadius:"25%",fontSize:"smaller",display:'flex',justifyContent:"center",backgroundColor:"#eafad1"}} onClick={onClose}><IoCloseSharp/></button>
      </div>
    </div>,
    document.body
  );
}
