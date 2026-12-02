import React from 'react';
import styles from "./Header.module.css";
import LeftSide_Links from "./LeftSide_Links.jsx";
import Title from "./Title.jsx";
import RightSide_Links from "./RightSide_Links.jsx";
import PrimaryBtn from "../../components/UI/PrimaryBtn/PrimaryBtn.jsx";

import useMediaQuery from '../../hooks/useMediaQuery.js';

import account_icon from "../..//assets/account-person_icon.svg";

export default function Header() {
    const Desktop = useMediaQuery(1150);

    return (
        <div className={styles.Header_Container}>
            {Desktop && <LeftSide_Links></LeftSide_Links>}
            <Title></Title>
            <RightSide_Links Desktop={Desktop}>
                <PrimaryBtn>
                    <img className='no-select' src={account_icon}>
                    </img><span>Connexion</span>
                </PrimaryBtn>
            </RightSide_Links>
        </div>
    )
}