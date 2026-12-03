import React from 'react';
import styles from "./Header.module.css";
import lavoisier_NoBg from "../../assets/imgs/lavoisier-no-bg.png";
import "../../index.css"


export default function Title() {
    return (
        <div className={styles.Title_Container}>
            <a href="/">
                <img id={styles.lavoisier_RL_Icon}
                    className="no-select" 
                    src={lavoisier_NoBg}>
                </img>
            </a>
            <h2 id={styles.Title}>Cité Scolaire Lavoisier</h2>
            <section id={styles.Title_smtcs} className="no-select">
                Paris
                <span style={{ fontFamily:"ui-serif", opacity:'1',  fontSize:'1.5rem'}}>
                &nbsp;5
                </span>
                &nbsp;ème
            </section>
        </div>
    )
}