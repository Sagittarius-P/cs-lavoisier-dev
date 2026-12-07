import styles from "./Header_Banner.module.css";
import "../../index.css";


export default function Header_Banner({children, bannerSrc}) {
    return (
        <div id={styles.Header_Banner_Img} style={
                                                bannerSrc
                                                ? { backgroundImage: `url('${bannerSrc}')`, backgroundRepeat: 'no-repeat' }
                                                : { background: 'transparent' }
                                            } className={`no-select ${bannerSrc ? styles.hasBanner : ''}`}>
            <div className={`${styles.Header_Banner_Content} ${bannerSrc ? styles.hasBanner : ''}`}>
                {children}
            </div>
        </div>
    )
}