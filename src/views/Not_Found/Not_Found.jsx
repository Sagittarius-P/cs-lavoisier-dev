import { useLocation } from "react-router-dom";
import styles from "./Not_Found.module.css";
import Header from "../../layout/Header/Header";
import Header_Banner from "../../layout/Header_Banner/Header_Banner.jsx";
import PrimaryBtn from "../../components/UI/PrimaryBtn/PrimaryBtn.jsx";


export default function Not_Found() {
    const location = useLocation();

    return (
        <div className={styles.app}>
            <Header></Header>
            <Header_Banner>
                <div className={styles.Header_Banner_404_Container}>
                    <div className={styles.Header_Banner_404_Content}>
                        <h1 id={styles.Header_Banner_Title}>404</h1>
                        <span id={styles.Header_Banner_Description}>La page <span id={styles.Header_Banner_Description_PathName}>{location.pathname}</span> semble introuvable.</span>
                    </div>
                    <PrimaryBtn redirect={'/'} padding='15px 25px'>Retour à la page d'accueil</PrimaryBtn>
                </div>
            </Header_Banner>
        </div>
    )
}