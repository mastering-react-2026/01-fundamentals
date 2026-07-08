// ============================================================
// Exercise 2 — Profile Card with Props
// ============================================================
// Concepts: Props, Destructuring, children, Fragment, Default Props
//
// TODO: Build a reusable ProfileCard component that:
//   - Accepts name, role, avatar props (with defaults)
//   - Renders avatar, name, role, a separator, and children
//   - The `children` prop renders content passed between tags
//
// HINT: Destructure props in the function signature:
//       function ProfileCard({ name = 'Guest', role = 'User', avatar = '', children })
// ============================================================

function ProfileCard({ name = 'Guest', role = 'User', avatar = '', children }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      {/* TODO: Render avatar as <img> (round, 200px wide) */}
      {/* HINT: style={{ borderRadius: '50%', width: 200 }} */}

      {/* TODO: Render name in <h2> */}

      {/* TODO: Render role in <p> (color gray, italic) */}
      {/* HINT: style={{ color: '#666', fontStyle: 'italic' }} */}

      {/* TODO: Add a <hr /> separator */}

      {/* TODO: Render children inside a <div> with marginTop: '1rem' */}
    </div>
  );
}

export default ProfileCard;
