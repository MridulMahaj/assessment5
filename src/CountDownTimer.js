import React, { useState, useEffect, useContext, createContext } from "react";

// Context to share countdown state
const CountdownContext = createContext();

const Countdown = () => {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [status, setStatus] = useState("idle"); // idle | running | paused

  useEffect(() => {
    let timer;
    if (status === "running" && count > 0) {
      timer = setInterval(() => {
        setCount((prev) => prev - 1);
      }, 1000);
    } else if (count === 0 && status === "running") {
      setStatus("idle");
    }
    return () => clearInterval(timer);
  }, [status, count]);

  const startCountdown = () => {
    const num = parseInt(inputValue);
    if (num >= 1 && num <= 60) {
      setCount(num);
      setStatus("running");
    }
  };

  const pauseResume = () => {
    setStatus((prev) => (prev === "running" ? "paused" : "running"));
  };

  const cancel = () => {
    setCount(0);
    setInputValue("");
    setStatus("idle");
  };

  return (
    <CountdownContext.Provider
      value={{ count, inputValue, setInputValue, status, startCountdown, pauseResume, cancel }}
    >
      <div>
        Countdown: <span>{count > 0 ? count : "Ready"}</span>
      </div>
      <InputCount />
      <PauseResumeButton />
      <CancelButton />
    </CountdownContext.Provider>
  );
};

const InputCount = () => {
  const { inputValue, setInputValue, status } = useContext(CountdownContext);
  return (
    <input
      placeholder="Please set time"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      disabled={status !== "idle"}
    />
  );
};

const PauseResumeButton = () => {
  const { status, startCountdown, pauseResume } = useContext(CountdownContext);
  const label =
    status === "idle" ? "Start" : status === "running" ? "Pause" : "Continue";

  const handleClick = () => {
    if (status === "idle") startCountdown();
    else pauseResume();
  };

  return <button onClick={handleClick}>{label}</button>;
};

const CancelButton = () => {
  const { cancel, status } = useContext(CountdownContext);
  return <button onClick={cancel} disabled={status === "idle"}>Cancel</button>;
};

export default Countdown;
