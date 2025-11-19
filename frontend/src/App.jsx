import React from 'react';
import AskForm from './components/AskForm';

export default function App(){
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>AI Q&A (Scraped Data)</h1>
      <AskForm />
    </div>
  );
}
