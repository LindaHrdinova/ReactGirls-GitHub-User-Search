import { CiSearch } from 'react-icons/ci';
import { useState } from 'react';

export const NickInput = ({ setNickText }) => {
  const [inputText, setInputText] = useState<string>('');

  return (
    <>
      <form
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          setNickText(inputText);
        }}
      >
        <label htmlFor="searchNick">Nick </label>
        <input
          name="searchNick"
          onChange={(e) => setInputText(e.target.value)}
        />
        <button type="submit">
          <CiSearch />
        </button>
      </form>
    </>
  );
};
