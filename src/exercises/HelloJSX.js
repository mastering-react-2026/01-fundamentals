// ============================================================
// Exercise 1 — Hello React + JSX
// ============================================================
// Concepts: Component, JSX, Expressions, Rendering
//
// TODO: Create a component that renders:
//   1. An <h1> with your name
//   2. A <p> with a short bio about yourself
//   3. A <ul> listing your top 3 skills
//   4. The current year using a JS expression inside curly braces
//
// HINT: JS expressions go inside { } — try { new Date().getFullYear() }
// HINT: Self-closing tags must end with /> e.g. <br />
// ============================================================

function HelloJSX() {
  // TODO: return JSX that matches the requirements above
  // HINT: A function component must return a single parent element.
  //       Wrap multiple elements in a <div> or use <></> (Fragment).

  return (
    <div className="card">
      {/*
        TODO: Add an <h1> with your name

        TODO: Add a <p> with a short bio

        TODO: Add a <h3> "Skills" heading

        TODO: Add a <ul> with 3 <li> items

        TODO: Add a <p> that says "Year: 2026" using a JS expression
        HINT: { new Date().getFullYear() }
      */}
    </div>
  );
}

export default HelloJSX;
