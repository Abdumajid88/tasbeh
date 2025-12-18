import React, { useState, useEffect } from "react";
import "./ZikrCounter.css";

const ZikrCounter = () => {
  const [time, setTime] = useState(null);
  const [tasbeh, setTasbeh] = useState(0);
  const [all, setAll] = useState(0);
  const [duo, setDuo] = useState("Allohni pok deb bilaman");
  const [conut, setConut] = useState(false);

  const date = new Date();

  const timer = () => {
    const hour = date.getHours() < 10 ? `0${date.getHours()}` : date.getHours();
    const minut =
      date.getMinutes() < 10 ? `0${date.getMinutes()}` : date.getMinutes();

    const farmatTime = ` ${hour} : ${minut}`;
    setTime(farmatTime);
  };

  setInterval(() => {
    timer();
  }, 10000);

  const counterTasbeh = () => {
    if (tasbeh == 99) {
      setTasbeh(0);
    }
    setTasbeh((prev) => prev + 1);
    setAll((prev) => prev + 1);
  };

  useEffect(() => {
    if (tasbeh > 37 && tasbeh < 67) {
      setDuo("Alloh eng ulug‘dir");
    } else if (tasbeh > 67 && tasbeh < 99) {
      setDuo("Allohga hamd bo‘lsin");
    } else if (tasbeh == 99) {
      setDuo("Allohni pok deb bilaman ");
    }
    ;
  }, [tasbeh]);

  return (
    <div className="zikr-container">
      <header className="zikr-header">
        <span className="time">{time}</span>
        <span className="title">Zikrlar sanog'i</span>
        <div className="icons">
          <i
            onClick={() => setConut(!conut)}
            className={
              conut ? " fa-solid fa-volume-down" : "fa-solid fa-volume-xmark"
            }
          ></i>
          <span className="icon">99</span> 🔄
        </div>
      </header>

      <main className="zikr-main">
        <div className="progress-circle">
          <div className="progress-text">{tasbeh}/99</div>
        </div>
        <div className="total">Jami:{all}</div>

        <button onClick={counterTasbeh} className="zikr-button">
          {tasbeh}
        </button>
        <h1>{duo}</h1>
      </main>
    </div>
  );
};

export default ZikrCounter;
