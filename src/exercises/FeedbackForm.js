// ============================================================
// Exercise 4 — Feedback Form
// ============================================================
// Concepts: Forms, Controlled Inputs, Multiple State Fields, onSubmit
//
// TODO: Build a feedback form with name, rating (dropdown), message (textarea),
//       and a live preview that updates as the user types.
// ============================================================

// TODO: Import useState from 'react'

function FeedbackForm() {
  // TODO 1: Create a single state object for form data
  // HINT: const [form, setForm] = useState({ name: '', rating: '5', message: '' });

  // TODO 2: Create a generic onChange handler
  //         It should update the correct field based on e.target.name
  // HINT: const handleChange = (e) => {
  //         const { name, value } = e.target;
  //         setForm(prev => ({ ...prev, [name]: value }));
  //       };

  // TODO 3: Create a handleSubmit that alerts the form data
  //         Don't forget to prevent the default form submission
  // HINT: e.preventDefault(); alert(JSON.stringify(form));

  return (
    <div className="card">
      <h2>Feedback Form</h2>

      {/* TODO: Create a <form> with onSubmit={handleSubmit} */}
      {/*         - Text input (name="name", value, onChange) */}
      {/*         - Rating dropdown (name="rating", value, onChange) */}
      {/*         - Textarea (name="message", value, onChange) */}
      {/*         - Submit button */}
      {/* HINT: <input type="text" name="name" value={form.name} onChange={handleChange} /> */}
      {/* HINT: <select name="rating" value={form.rating} onChange={handleChange}> ... </select> */}

      <hr style={{ margin: '1rem 0' }} />

      <h3>Live Preview</h3>
      {/* TODO: Display form.name, form.rating, form.message */}
      {/* HINT: <p><strong>Name:</strong> {form.name}</p> */}
    </div>
  );
}

export default FeedbackForm;
