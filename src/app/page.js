
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Hello Next</h1>
        <User name="om prakash"/>
      </main>

      
    </div>
  );
}

const User=(props)=>{
        return(
          <div>
            <h1>My Name is {props.name} gujre</h1>
          </div>
        ) 
      }
