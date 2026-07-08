function HelloJSX() {
  return (
    <div className="card">
      <h1>Rocco</h1>
      <p>I'm a full-stack developer passionate about teaching React and building great user experiences.</p>
      <h3>Skills</h3>
      <ul>
        <li>React & TypeScript</li>
        <li>Node.js & Express</li>
        <li>CSS & Tailwind</li>
      </ul>
      <p>Year: {new Date().getFullYear()}</p>
    </div>
  );
}

export default HelloJSX;
