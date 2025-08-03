import React, { useState } from 'react';
import API from '../api';

const ComplaintForm = () => {
  const [form, setForm] = useState({ title: '', description: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/complaints', form);
      alert('Complaint submitted');
      setForm({ title: '', description: '' });
    } catch (err) {
      alert(err.response?.data?.msg || 'Submission failed');
    }
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Submit a Complaint</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        <input style={inputStyle} type="text" placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea style={textareaStyle} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button style={buttonStyle} type="submit">Submit</button>
      </form>
    </div>
  );
};

const containerStyle = { maxWidth: '500px', margin: '40px auto', textAlign: 'center' };
const formStyle = { display: 'flex', flexDirection: 'column', gap: '12px' };
const inputStyle = { padding: '10px', fontSize: '16px', borderRadius: '6px', border: '1px solid #ccc' };
const textareaStyle = { ...inputStyle, minHeight: '100px' };
const buttonStyle = { padding: '10px', fontSize: '16px', backgroundColor: '#1976d2', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' };
const titleStyle = { marginBottom: '20px' };

export default ComplaintForm;
