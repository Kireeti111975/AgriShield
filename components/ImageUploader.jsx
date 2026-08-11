'use client';

import { useState } from 'react';
import { Upload, X } from 'lucide-react';

export default function ImageUploader({ onImageSelected }) {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        if (onImageSelected) onImageSelected(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setPreview(null);
    if (onImageSelected) onImageSelected(null);
  };

  return (
    <div style={{ width: '100%', margin: '12px 0' }}>
      {!preview ? (
        <label style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
          height: '140px',
          border: '2px dashed #cbd5e1',
          borderRadius: '12px',
          cursor: 'pointer',
          backgroundColor: '#f8fafc',
          padding: '16px',
          boxSizing: 'border-box'
        }}>
          <Upload style={{ width: '24px', height: '24px', color: '#64748b', marginBottom: '8px' }} />
          <span style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>Click to upload crop or soil photo</span>
          <span style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>PNG, JPG, or WEBP</span>
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFileChange} />
        </label>
      ) : (
        <div style={{
          position: 'relative',
          width: '100%',
          maxHeight: '200px',
          height: '200px',
          backgroundColor: '#0f172a',
          borderRadius: '12px',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <img 
            src={preview} 
            alt="Crop Preview" 
            style={{
              maxWidth: '100%',
              maxHeight: '100%',
              width: 'auto',
              height: 'auto',
              objectFit: 'contain'
            }} 
          />
          <button
            onClick={clearImage}
            type="button"
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              padding: '6px',
              backgroundColor: 'rgba(0,0,0,0.7)',
              color: 'white',
              borderRadius: '50%',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            <X style={{ width: '16px', height: '16px' }} />
          </button>
        </div>
      )}
    </div>
  );
}