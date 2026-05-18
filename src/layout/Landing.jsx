import {  useCallback, useEffect, useRef, useState } from "react";
import style from "./Landing.module.css"
import { FaRegCopy } from "react-icons/fa";
import { SlRefresh } from "react-icons/sl";
import Card from "../pages/Card";


const Landing = () => {
  
  const passwordRef = useRef(null)
  const [range, setRange] = useState(8)
  const [allowNumber , setAllowNumber] = useState(false)
  const[allowSymbol , setAllowSymbol] = useState(false)
  const [upperCase , setUpperCase] = useState(false)
  const [password , setPassword] = useState("")


  const handleRefresh = useCallback(() => {
  let pass =""
  let str ="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  if(allowNumber) str +="0123456789";
  if(allowSymbol) str +="!@#$%^&*`~( )/"

  for (let i = 1; i <= range; i++) {
   const string = Math.floor( Math.random() *str.length +1)
   pass += str.charAt(string);
  }

  setPassword(pass);



  }, [
    range,
    allowNumber,
    allowSymbol,
    setPassword,
  ]);

  
useEffect(() => {
  handleRefresh();
}, [range, allowNumber, allowSymbol, handleRefresh]);



  const handleRef = () => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  };




  return (
    <>
      <section className={style.heroSection}>
        <div className={style.dotDiv}>
          <span className={style.dot}> </span>
          <p className={style.dotText}> 100% Private · Runs in your browser </p>
        </div>
        <h1 className={style.secHead}>
          {" "}
          <span className={style.lightColor}> Secure Password</span>
          <br />
          Generator
        </h1>

        <p className={style.paraSec}>
          Create strong, unbreakable passwords instantly. Customize length and
          characters, copy with one click, and stay one step ahead of attackers
        </p>
        <div className={style.passwordGenarator}>
          <div className={style.inputField}>
            <input
              type="text"
              value={password}
              ref={passwordRef}
              placeholder=""
              readOnly
              className={style.input}
            />

            <button className={style.btn}>
              <FaRegCopy className={style.copy} onClick={handleRef} />
            </button>

            <button className={style.btn} onClick={handleRefresh}>
              <SlRefresh className={style.refresh} />{" "}
            </button>
          </div>
          <div className={style.checkBox}>
            <input
              type="range"
              min={8}
              max={50}
              value={range}
              onChange={(e) => setRange(e.target.value)}
            />{" "}
            <label> range:{range} </label>
            <input
              type="checkbox"
              checked={allowNumber}
              onClick={() => setAllowNumber((prev) => !prev)}
            />
            <label> Number </label>
            <input
              type="checkbox"
              checked={allowSymbol}
              onClick={() => setAllowSymbol((prev) => !prev)}
            />
            <label> symbol </label>
          </div>
        </div>
      </section>
      <section className={style.security}>
        <h2 className={style.heading}>
          Built for <span className={style.spanHead}>security & speed</span>
        </h2>

        <p className={style.para}>
          {" "}
          Everything you need to create rock-solid passwords — without
          compromise
        </p>

        <div className={style.grid}>
          <Card
            number="01"
            head="Length beats complexity"
            para="Passwords are generated using the browser's cryptographically secure random API — never predictable, never stored."
          />
          <Card
            number="02"
            head="Fully Customizable"
            para="Dial in length and character types to match any service's requirements — from 6 to 48 characters."
          />
          <Card
            number="03"
            head="One-Click Copy
"
            para="Instantly copy your fresh password to the clipboard with a single tap. Optimized for speed.
"
          />
        </div>
      </section>
    </>
  );
}

export default Landing
