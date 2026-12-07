import { Link } from 'react-router-dom';
import styles from "./Header.module.css";
import "../../index.css";


export default function RightSide_Links({ Desktop, Mobile, onHoverChange, children }) {
    const links = [
        {label: 'Collège', href: '/college'},
        {label: 'Lycée', href: '/lycee'},
        {label: 'CPGE', href: '/CPGE'}
    ];

    const wrapperClassName = styles.RightSide_Links_Wrapper;
    const labelsClassName = `${styles.RightSide_Links} no-select`;

    return (
        Boolean(Mobile) && (
            <nav className={styles.RightSide_Links_Container}>
                <ul>
                    {Desktop && links.map((link, idx) => (
                        <li key={idx}>
                            <Link className={wrapperClassName}
                                  to={link.href}
                                  onMouseEnter={() => onHoverChange(true)}
                                  onMouseLeave={() => onHoverChange(false)}>
                                <span className={labelsClassName}>{link.label}</span>
                            </Link>
                        </li>
                    ))}
                    {children}
                </ul>
            </nav>
        )
    );
}