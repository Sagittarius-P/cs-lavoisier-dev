import styles from "./Mobile_Sidebar.module.css";
import PrimaryBtn from "../../../components/UI/PrimaryBtn/PrimaryBtn";

function Sidebar() {
    return (
        <div className={styles.sidebar_Btn_Container}>
            <PrimaryBtn fontSize={'45px'}
                        padding={'8px 16px'}
                        borderRadius={'8px'}>≡</PrimaryBtn>
        </div>
    )
}

export default Sidebar;