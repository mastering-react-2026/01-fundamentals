// ============================================================
// Exercise 4 — Feedback Form
// ============================================================
// Concepts: Forms, Controlled Inputs, Multiple State Fields, onSubmit
//
// TODO: Build a feedback form with name, rating (dropdown), message (textarea),
//       and a preview section that updates as the user types.
// ============================================================

// TODO: Import useState from 'react'

function FeedbackForm() {
  // TODO 1: Create a single state object for form data:
  //   { name: '', rating: '5', message: '' }
  // HINT: const [form, setForm] = useState({ name: '', rating: '5', message: '' });

  // TODO 2: Create a generic onChange handler that updates the correct field
  //         based on the input's name attribute
  // HINT: const handleChange = (e) => {
  //         const { name, value } = e.target;
  //         setForm(prev => ({ ...prev, [name]: value }));
  //       };

  // TODO 3: Create a handleSubmit that alerts the form data and prevents default
  // HINT: e.preventDefault();
  // HINT: alert(JSON.stringify(form));

  return (
    <div className="card">
      <h2>Feedback Form</h2>

      {/* TODO: Create a <form> with onSubmit={handleSubmit} */}

        {/* TODO: Name input — text, name="name", value={form.name}, onChange={handleChange} */}
        {/* HINT: <label>Name</label> */}
        {/* HINT: <input type="text" name="name" value={form.name} onChange={handleChange} /> */}

        {/* TODO: Rating dropdown — name="rating", value={form.rating}, onChange={handleChange} */}
        {/* HINT: <select name="rating" value={form.rating} onChange={handleChange}> */}
        {/*         <option value="5">5 - Excellent</option> */}
        {/*         <option value="4">4 - Good</option> */}
        {/*         ... */}
        {/*       </select> */}

        {/* TODO: Message textarea — name="message", value={form.message}, onChange={handleChange} */}

        {/* TODO: Submit button */}

      {/* </form> */}

      <hr style={{ margin: '1rem 0' }} />

      <h3>Live Preview</h3>
      {/* TODO: Display form.name, form.rating, form.message as they're typed */}
      {/* HINT: <p><strong>Name:</strong> {form.name}</p> */}
    </div>
  );
}

export default FeedbackForm;
