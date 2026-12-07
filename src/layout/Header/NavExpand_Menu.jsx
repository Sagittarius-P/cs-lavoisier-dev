import styles from "./Header.module.css";


export default function NavExpand_Menu({ isHovered, onHoverChange }) {
    return (
        <div className={`${styles.NavExpand_Menu_Container} ${isHovered ? styles.menu_Expanded : ''}`}
             onMouseEnter={() => onHoverChange(true)}
             onMouseLeave={() => onHoverChange(false)}>
        </div>
    )
}