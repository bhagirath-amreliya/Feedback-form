

import React, { useState } from 'react'

const ValidationCom = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
    rating: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <h2>Feed-back Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required value={form.name} onChange={handleChange} />
          <br /><br />
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" required value={form.email} onChange={handleChange} />
          <br /><br />
          <label htmlFor="message">Message:</label>
          <textarea id="message" name="message" required value={form.message} onChange={handleChange}></textarea>
          <br /><br />
          <label htmlFor="rating">Rating:</label>
          <select id="rating" name="rating" required value={form.rating} onChange={handleChange}>
            <option value="">Select a rating</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
          <br /><br />
          <button type="submit">Submit</button>
        </div>
      </form>

      {submitted && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '16px' }}>
          <h3>Submitted Details</h3>
          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Message:</strong> {form.message}</p>
          <p><strong>Rating:</strong> {form.rating}</p>
        </div>
      )}
    </div>
  )
}

export default ValidationCom;

