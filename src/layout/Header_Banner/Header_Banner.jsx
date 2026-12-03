import { useEffect, useState, useRef } from "react";
import styles from "./Header_Banner.module.css";
import "../../index.css";
import getRandomNbr from "../../hooks/getRandomNbr.js";


export default function Header() {
    const [currentIdx, setIdx] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const newIdx = getRandomNbr(3);
            setIdx(newIdx);
        }, 3000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div id={styles.Header_Banner_Img} style={{ background: `url(${new URL(`../../assets/imgs/lavoisier-header-banner-key-${currentIdx}.jpg`, import.meta.url).href}) center/cover no-repeat` }} className="no-select">
            <div className={styles.Header_Banner_Content}>
                <h2 id={styles.Header_Banner_WelcomeMsg}>Bienvenue à la Cité Scolaire Lavoisier.</h2>
            </div>
        </div>
    )
}