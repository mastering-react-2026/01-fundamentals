function ProfileCard({ name = 'Guest', role = 'User', avatar = '', children }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <img src={avatar} alt={name} style={{ borderRadius: '50%', width: 200 }} />
      <h2>{name}</h2>
      <p style={{ color: '#666', fontStyle: 'italic' }}>{role}</p>
      <hr />
      <div style={{ marginTop: '1rem' }}>{children}</div>
    </div>
  );
}

export default ProfileCard;
