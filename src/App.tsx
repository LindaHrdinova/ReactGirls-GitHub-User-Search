import './App.css';
import { NickInput } from './components/NickInput/NickInput';
import { useState, useEffect } from 'react';
import { Users } from './components/Users/Users';

const App = () => {
  const [nickText, setNickText] = useState<string>('');
  const [gitHubUsers, setGitHubUsers] = useState(null);

  useEffect(() => {
    const fetchName = async () => {
      const response = await fetch(
        `https://api.github.com/search/users?q=${nickText}`,
      );
      const data = await response.json();
      setGitHubUsers(data.items);
    };

    fetchName();
    console.log(gitHubUsers);
  }, [nickText]);

  return (
    <main>
      <h1>GitHub User Search</h1>
      <NickInput setNickText={setNickText} />
      {gitHubUsers && gitHubUsers !== null ? (
        <Users gitHubUsers={gitHubUsers} />
      ) : null}
    </main>
  );
};

export default App;
