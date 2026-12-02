import React from "react";
import styles from "./Header.module.css";
import "../../index.css";


export default function RightSide_Links({ Desktop, children }) {
    const links = [
        {label: 'Collège', href: '#college'},
        {label: 'Lycée', href: '#lycee'},
        {label: 'CPGE', href: '#CPGE'}
    ];

    const wrapperClassName = styles.RightSide_Links_Wrapper;
    const labelsClassName = `${styles.RightSide_Links} no-select`;

    return (
        <nav className={styles.RightSide_Links_Container}>
            <ul>
                {Desktop && links.map((link, idx) => (
                    <li key={idx}>
                        <a className={wrapperClassName} href={link.href}>
                            <span className={labelsClassName}>{link.label}</span>
                        </a>
                    </li>
                ))}
                {children}
            </ul>
        </nav>
    );
}