import { Link } from 'react-router-dom';
import styles from "./Header.module.css";
import "../../index.css";


export default function LeftSide_Links( {onHoverChange} ) {
    const links = [
        {label: 'Présentation', href: '/presentation'},
        {label: 'Inscription', href: '/inscription'},
        {label: 'Galerie', href: '/galerie'}
    ];

    const wrapperClassName = styles.LeftSide_Links_Wrapper;
    const labelsClassName = `${styles.LeftSide_Links} no-select`;

    return (
        <nav className={styles.LeftSide_Links_Container}>
            <ul>
                {links.map((link, idx) => {
                    return (
                        <li key={idx}>
                            <Link className={wrapperClassName}
                                  to={link.href}
                                  onMouseEnter={() => onHoverChange(true)}
                                  onMouseLeave={() => onHoverChange(false)}>
                                <span className={labelsClassName}>{link.label}</span>
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    );
}