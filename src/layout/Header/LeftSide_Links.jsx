import React from "react";
import styles from "./Header.module.css";
import "../../index.css";


export default function LeftSide_Links() {
    const links = [
        {label: 'Présentation', href: '#presentation'},
        {label: 'Inscription', href: '#inscription'},
        {label: 'Galerie', href: '#galerie'}
    ];

    const wrapperClassName = styles.LeftSide_Links_Wrapper;
    const labelsClassName = `${styles.LeftSide_Links} no-select`;

    return (
        <nav className={styles.LeftSide_Links_Container}>
            <ul>
                {links.map((link, idx) => {
                    return (
                        <li key={idx}>
                            <a className={wrapperClassName} href={link.href}>
                                <span className={labelsClassName}>{link.label}</span>
                            </a>
                        </li>
                    )
                })}
            </ul>
        </nav>
    );
}