'use client'
import styles from "./page.module.css";

export default function Home() {

  const apple=()=>{
    alert("fruit")
  }
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Event, Functions and State</h1>
        <button onClick={()=>alert("Hello Nextjs")}>Click me</button>
      </main>

      
    </div>
  );
}

