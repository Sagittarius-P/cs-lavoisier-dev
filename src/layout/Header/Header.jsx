import { useNavigate } from "react-router-dom";
import { useState } from "react";
import styles from "./Header.module.css";
import LeftSide_Links from "./LeftSide_Links.jsx";
import Title from "./Title.jsx";
import RightSide_Links from "./RightSide_Links.jsx";
import PrimaryBtn from "../../components/UI/PrimaryBtn/PrimaryBtn.jsx";
import NavExpand_Menu from "./NavExpand_Menu.jsx";
import Sidebar from "./Mobile_Sidebar/Mobile_Sidebar.jsx";

import useMediaQuery from '../../hooks/useMediaQuery.jsx';

import account_icon from "../../assets/icons/account-person.svg";

export default function Header() {
    const [isHovered, setIsHovered] = useState(false);

    const Desktop = useMediaQuery(1150);
    const Mobile = useMediaQuery(768);

    const navigate = useNavigate();

    return (
        <div className={styles.Header_Container}>
            {Desktop && <><NavExpand_Menu isHovered={isHovered} onHoverChange={setIsHovered}></NavExpand_Menu><LeftSide_Links onHoverChange={setIsHovered}></LeftSide_Links></>}
            {Desktop ? <Title></Title> : Mobile ? <><Sidebar></Sidebar><Title></Title></> : <Sidebar></Sidebar>} 
            <RightSide_Links Desktop={Desktop} Mobile={Mobile} onHoverChange={setIsHovered}>
                <PrimaryBtn 
                    padding='15px 20px'
                    onClick={() => navigate('/login')}>
                    <img className='no-select' src={account_icon}>
                    </img><span>Connexion</span>
                </PrimaryBtn>
            </RightSide_Links>
        </div>
    )
}