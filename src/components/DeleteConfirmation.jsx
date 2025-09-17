import { useEffect, useRef, useState } from "react";

const TIMER = 3000;

export default function DeleteConfirmation({ onConfirm, onCancel }) {
  const timerRef = useRef();
  const [remainingTime,setRemainingTime] = useState(TIMER)

  useEffect(()=>{
    const interval = setInterval(()=>{
      setRemainingTime(prevTime => prevTime - 10);
    },10);
    
    return ()=>{
      clearInterval(interval);
    }
  },[]);
  

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      onConfirm(); 
    }, 5000);

    return () => clearTimeout(timerRef.current);
  }, [onConfirm]);

  function handleCancel() {
    clearTimeout(timerRef.current);
    onCancel(); 
  }

  
  function handleConfirm() {
    clearTimeout(timerRef.current);
    onConfirm();
  }

  return (
    <div id="delete-confirmation">
      <h2>Are you sure?</h2>
      <p>Do you really want to remove this place?</p>
      <div id="confirmation-actions">
        <button onClick={handleCancel} className="button-text">
          No
        </button>
        <button onClick={handleConfirm} className="button">
          Yes
        </button>
      </div>
      <progress value={remainingTime} max={TIMER} />
    </div>
  );
}
