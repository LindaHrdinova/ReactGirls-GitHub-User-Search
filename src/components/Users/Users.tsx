import { User } from '../User/User';

export const Users = ({ gitHubUsers }) => {
  console.log(gitHubUsers);
  return (
    <>
      {gitHubUsers.map((gitHubUser, index) => (
        <div key={index}>
          <h2>text</h2>
          <User user={gitHubUser} />
        </div>
      ))}
    </>
  );
};
