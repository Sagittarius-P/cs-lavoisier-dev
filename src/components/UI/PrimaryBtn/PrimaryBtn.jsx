import { Link } from 'react-router-dom';
import styles from "./PrimaryBtn.module.css";


export default function PrimaryBtn({ children, redirect, onClick, fontSize, width, height, padding, borderRadius }) {
    const invokeRipple_Span = (e) => {
        const ripple = document.createElement('span');
        ripple.classList.add(styles.btnRipple_Wave);

        const dim = Math.min(e.currentTarget.offsetWidth, e.currentTarget.offsetHeight);
        const rect = e.currentTarget.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + 'px';
        ripple.style.top = e.clientY - rect.top + 'px';
        ripple.style.width = dim + 'px';
        ripple.style.height = dim + 'px';
        e.currentTarget.appendChild(ripple)

        ripple.addEventListener('animationend', () => {
            ripple.remove();
        }, {once: true})
    }
    
    return (
        redirect
        ? <Link id={styles.PrimaryBtn} onPointerDown={invokeRipple_Span} to={redirect} style={{ fontSize: `${fontSize}`, width: `${width}`, height: `${height}`, padding: `${padding}`, borderRadius: `${borderRadius}`}}>{children}</Link>
        : <button id={styles.PrimaryBtn} className='no-select' onPointerDown={invokeRipple_Span} onClick={onClick} style={{ fontSize: `${fontSize}`, width: `${width}`, height: `${height}`, padding: `${padding}`, borderRadius: `${borderRadius}`}}>{children}</button>
    )
}