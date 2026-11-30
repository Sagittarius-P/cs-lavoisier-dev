import { useState } from "react";
import "../index.css";
import styles from "./topHeader.module.css";
import lavoisier_NoBg from "../assets/lavoisier-no_bg.png";


function TopHeader() {
    return (
        <div className={styles.topHeader_Container}>
            <div className={styles.wbTitle_Container}>
                <a href="/">
                    <img id={styles.lavoisier_RL_Icon}
                        className="no-select" 
                        src={lavoisier_NoBg}>
                    </img>
                </a>
                <h2 id={styles.wbTitle}>Cité Scolaire Lavoisier</h2>
                <section id={styles.wbTitle_smtcs} className="no-select">Paris <span style={{ fontFamily:"ui-serif", opacity:'1',  fontSize:'1.5rem'}}>5</span>&nbsp;ème</section>
            </div>
        </div>
    )
}


export default TopHeader;