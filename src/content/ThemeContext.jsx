import React, { createContext, useState } from 'react';

const theme = {
        background:"bg-primary",
        color:"text-white",
    }

const ThemeContext = createContext(null);


const ThemeContextHolder =({children})=>{

    const [isDark,setDarkTheme] = useState(false);

    return(
        <ThemeContext.Provider value={{theme,isDark,setDarkTheme}}>
            {children}
        </ThemeContext.Provider>
    ) 
}
export default ThemeContextHolder;
export {ThemeContext};