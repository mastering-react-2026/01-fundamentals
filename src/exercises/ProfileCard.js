// ============================================================
// Exercise 2 — Profile Card with Props
// ============================================================
// Concepts: Props, Destructuring, children, Fragment, Default Props
//
// TODO: Build a reusable ProfileCard component that accepts props
//       and renders a styled profile card.
//
// HINT: Destructure props in the function parameter:
//       function ProfileCard({ name, role, avatar, children })
// ============================================================

// ---------- ProfileCard ----------
// TODO: Accept props: name (string), role (string), avatar (string - URL)
//       Destructure them in the function signature
// HINT: Default props if none provided:
//       function ProfileCard({ name = 'Guest', role = 'User', avatar = '' })
//
// TODO: Render:
//   1. An <img> with src={avatar} and alt={name}
//   2. An <h2> with the name
//   3. A <p> with the role
//   4. A <div> with {children} — so content passed between tags appears here
// HINT: The `children` prop is automatically available when you nest content
//       inside the component: <ProfileCard>...content...</ProfileCard>

function ProfileCard() {
  // TODO: Destructure name, role, avatar, children from props
  // HINT: function ProfileCard({ name, role, avatar, children })

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      {/*
        TODO: Render avatar image (200px width, round using style)
        HINT: style={{ borderRadius: '50%', width: 200 }}

        TODO: Render name in <h2>

        TODO: Render role in <p> (gray color, italic)

        TODO: Render a <hr /> separator

        TODO: Render children in a <div> with margin-top: 1rem
      */}
    </div>
  );
}

// ---------- Usage (for reference — this is already in App.jsx) ----------
// <ProfileCard name="Alice" role="Frontend Developer" avatar="https://i.pravatar.cc/200">
//   <p>Loves building accessible UI components.</p>
// </ProfileCard>

export default ProfileCard;
