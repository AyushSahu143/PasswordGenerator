import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [allowNum, setAllowNum] = useState(false);
  const [allowChar, setAllowChar] = useState(false);
  const [clicked, setClicked] = useState(false);

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (allowNum) str += "0123456789";
    if (allowChar) str += "!@#$%&*?{}[]()~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, allowNum, allowChar, setPassword]);

  useEffect(() => {
    passwordGenerator();
  }, [length, allowNum, allowChar, passwordGenerator]);

  const copyPassClipboard = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <>
      <div className="w-full h-screen flex flex-col justify-start items-center gap-0.5 bg-black">
        <h1 className="text-white text-3xl py-4">Password Generator</h1>
        <div className="bg-gray-500 rounded-lg flex flex-col justify-center items-center">
          <div className="mt-5">
            <input
              type="text"
              name="password"
              value={password}
              placeholder="password"
              readOnly
              ref={passwordRef}
              className="bg-gray-300 cursor-pointer w-xs"
            />
            <button
              onClick={copyPassClipboard}
              className="bg-[#FF9900] hover:bg-[#E68A00] active:bg-[#CC7A00] transition-colors duration-200 px-2 text-white border-2 cursor-pointer"
            >
              {clicked ? "Copied!" : "Copy"}
            </button>
          </div>
          <div className="my-5">
            <input
              type="range"
              name="dosa"
              min={8}
              max={50}
              value={length}
              className="ml-4 cursor-pointer"
              onChange={(e) => {
                setLength(Number(e.target.value));
              }}
            />
            <label htmlFor="dosa" className="text-[#FF9900] ml-1">
              length ({length})
            </label>
            <input
              type="checkbox"
              defaultChecked={allowNum}
              onChange={() => {
                setAllowNum((prev) => !prev);
              }}
              name="number"
              className="ml-6"
            />
            <label htmlFor="number" className="text-[#FF9900] ml-1">
              Numbers
            </label>
            <input
              type="checkbox"
              defaultChecked={allowChar}
              onChange={() => {
                setAllowChar((prev) => !prev);
              }}
              name="characters"
              className="ml-6"
            />
            <label htmlFor="characters" className="text-[#FF9900] ml-1 mr-4">
              Characters
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
