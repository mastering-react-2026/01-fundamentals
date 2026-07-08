import { useState } from 'react';

function FeedbackForm() {
  const [form, setForm] = useState({ name: '', rating: '5', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(form));
  };

  return (
    <div className="card">
      <h2>Feedback Form</h2>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} />

        <label>Rating</label>
        <select name="rating" value={form.rating} onChange={handleChange}>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Good</option>
          <option value="3">3 - Average</option>
          <option value="2">2 - Poor</option>
          <option value="1">1 - Terrible</option>
        </select>

        <label>Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} />

        <button type="submit">Submit</button>
      </form>

      <hr style={{ margin: '1rem 0' }} />
      <h3>Live Preview</h3>
      <p><strong>Name:</strong> {form.name}</p>
      <p><strong>Rating:</strong> {form.rating}</p>
      <p><strong>Message:</strong> {form.message}</p>
    </div>
  );
}

export default FeedbackForm;
