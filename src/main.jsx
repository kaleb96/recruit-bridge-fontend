import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import IndexLayout from '@/Layouts/IndexLayout';
import '@/index.css';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IndexLayout />
  </StrictMode>,
);
