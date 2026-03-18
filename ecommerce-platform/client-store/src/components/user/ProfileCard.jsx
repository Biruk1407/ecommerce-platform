const ProfileCard = ({ user }) => {
  return (
    <div className="profile-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
};

export default ProfileCard;