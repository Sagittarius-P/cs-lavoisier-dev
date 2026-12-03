import React from "react";
import { useState, useEffect } from "react";


export default function useMediaQuery(queryWidth) {
    const [matches, setMatches] = useState(window.innerWidth >= queryWidth)

    useEffect(() => {
        const handleResize = () => {
            setMatches(window.innerWidth >= queryWidth);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize)
        };
    }, [queryWidth]);

    return matches
}