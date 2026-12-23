import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import { createPortal } from 'react-dom';
import { IoIosClose } from "react-icons/io"
import './portal.css'

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className='portalparent'   style={{
      
      position: 'fixed',
      
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',

    }}>

      <div  className='main-info' style={{
        
        background: 'white',
        padding: '30px',
        borderRadius: '8px',
        margin:'10px',
   
      }}>
        {children}
  <button onClick={onClose} style={{ width: '36px',  position: 'absolute',
top:"20%",
right:"15%",
    height: '30px',
    borderRadius: '50%',
    border: '1px solid #fecaca',
    background: 'linear-gradient(135deg, #fff1f2, #ffe4e6)',
    color: 'black',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',

    fontSize: '24px',
    cursor: 'pointer',
    margin: '5px',
    boxShadow: '0 3px 8px rgba(220, 38, 38, 0.15)',}}><IoIosClose /></button>
      </div>
    </div>,
    document.body
  );
}