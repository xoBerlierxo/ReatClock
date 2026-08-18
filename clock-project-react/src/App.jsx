import { useEffect, useState } from "react";
import "./App.css";

function FlipUnit({ value, previousValue }) {
  const isFlipping = value !== previousValue;

  return (
    <div className={`flip-unit ${isFlipping ? "is-flipping" : ""}`}>
      <div className="digit digit-current">{value}</div>
      <div className="digit digit-previous">{previousValue}</div>
      <div className="digit digit-flip-top">{previousValue}</div>
      <div className="digit digit-flip-bottom">{value}</div>
    </div>
  );
}

function App() {
  const [time, setTime] = useState(() => new Date());
  const [previousTime, setPreviousTime] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((current) => {
        setPreviousTime(current);
        return new Date();
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentDigits = [
    String(Math.floor(time.getHours() / 10)),
    String(time.getHours() % 10),
    String(Math.floor(time.getMinutes() / 10)),
    String(time.getMinutes() % 10),
    String(Math.floor(time.getSeconds() / 10)),
    String(time.getSeconds() % 10),
  ];

  const previousDigits = [
    String(Math.floor(previousTime.getHours() / 10)),
    String(previousTime.getHours() % 10),
    String(Math.floor(previousTime.getMinutes() / 10)),
    String(previousTime.getMinutes() % 10),
    String(Math.floor(previousTime.getSeconds() / 10)),
    String(previousTime.getSeconds() % 10),
  ];

  return (
    <main className="clock-page">
      <div className="clock-card">
        <p className="label">Local Time</p>

        <div className="clock">
          <div className="digit-group">
            <FlipUnit value={currentDigits[0]} previousValue={previousDigits[0]} />
            <FlipUnit value={currentDigits[1]} previousValue={previousDigits[1]} />
          </div>

          <span className="separator">:</span>

          <div className="digit-group">
            <FlipUnit value={currentDigits[2]} previousValue={previousDigits[2]} />
            <FlipUnit value={currentDigits[3]} previousValue={previousDigits[3]} />
          </div>

          <span className="separator">:</span>

          <div className="digit-group">
            <FlipUnit value={currentDigits[4]} previousValue={previousDigits[4]} />
            <FlipUnit value={currentDigits[5]} previousValue={previousDigits[5]} />
          </div>
        </div>

        <p className="date">
          {time.toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </p>
      </div>
    </main>
  );
}

export default App;