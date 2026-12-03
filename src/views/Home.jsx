import Header from "../layout/Header/Header.jsx";
import HeaderBanner from '../layout/Header_Banner/Header_Banner.jsx';
import styles from "./Home.module.css";


function Home() {
    return (
        <div className={styles.app}>
            <Header></Header>
            <HeaderBanner></HeaderBanner>
        </div>
    )
}

export default Home;