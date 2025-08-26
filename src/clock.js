import { useEffect, useRef } from "react";

function Clock({ setHideDisplay, hideDisplay }) {
  const secondHandRef = useRef(null);
  const minuteHandRef = useRef(null);
  const hourHandRef = useRef(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const seconds = now.getSeconds();
      const minutes = now.getMinutes();
      const hours = now.getHours();

      if (secondHandRef.current) {
        secondHandRef.current.style.transform = `rotate(${
          seconds * 6 - 180
        }deg)`;
      }
      if (minuteHandRef.current) {
        minuteHandRef.current.style.transform = `rotate(${
          minutes * 6 + seconds * 0.1 - 180
        }deg)`;
      }
      if (hourHandRef.current) {
        hourHandRef.current.style.transform = `rotate(${
          (hours % 12) * 30 + minutes * 0.5 - 180
        }deg)`;
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="clock">
      <div className="center-dot" onClick={() => setHideDisplay(!hideDisplay)}></div>
      <div ref={hourHandRef} className="hour-hand"></div>
      <div ref={minuteHandRef} className="minute-hand"></div>
      <div ref={secondHandRef} className="second-hand"></div>
    </div>
  );
}

export default Clock;
