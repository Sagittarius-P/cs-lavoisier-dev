import React from 'react';
import styles from "./PrimaryBtn.module.css";


export default function PrimaryBtn({ children, onClick }) {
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
        <button id={styles.PrimaryBtn} className='no-select' onPointerDown={invokeRipple_Span} onClick={onClick}>
            {children}
        </button>
    )
}