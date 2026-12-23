import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import './formpopup.css'

function Modalform({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="formPopUp" style={{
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
      <div className='mainformpopup' style={{
        background: 'white',
        padding: '20px',
        borderRadius: '8px'
      }}>
        {children}
        <button style={{  position: 'absolute',
top:"10%",
right:"15%"}} onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}
export default Modalform