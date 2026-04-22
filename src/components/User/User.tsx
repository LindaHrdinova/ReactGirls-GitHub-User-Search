import './style.css';

export const User = ({ user }) => {
  console.log('User', user);
  return (
    <>
      <p>
        <img src={user.avatar_url} alt={user.login} className="user__icon" />
        <strong>Nick:</strong> {user.login}
      </p>
    </>
  );
};
