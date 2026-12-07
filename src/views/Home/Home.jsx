import Header from '../../layout/Header/Header.jsx';
import HeaderBanner from "../../layout/Header_Banner/Header_Banner.jsx"
import styles from "./Home.module.css";
import headerBanner from "../../assets/imgs/lavoisier-header-banner-key-2.jpg";


function Home() {
    return (
        <div className={styles.app}>
            <Header></Header>
            <HeaderBanner bannerSrc={headerBanner}>
                <h2 id={styles.Header_Banner_WelcomeMsg}>Bienvenue à la Cité Scolaire Lavoisier.</h2>
            </HeaderBanner>
        </div>
    )
}

export default Home;