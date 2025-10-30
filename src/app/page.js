'use client'
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [name, setName] = useState("state")

  
  const apple=()=>{
    // alert("fruit")
    setName("Ankit ")
  }
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Event, Functions and {name}</h1>
        <button onClick={()=> apple()}>Click me</button>
      </main>

      
    </div>
  );
}

