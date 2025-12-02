import React, { useContext, useEffect } from 'react'
import ChildParent from '../content/ChildParent'
import { ThemeContext } from '../content/ThemeContext'


const Home = () => {

const {isDark,theme} = useContext(ThemeContext);

  useEffect(() =>{
    console.log("Theme Changed in layout : ",theme , isDark);  
  },[theme,isDark]);

  return (
    <div className={`${isDark ? `${theme.background} ${theme.color}`: 'bg-danger text-white'} bg-gradient`}>
      Home
    <ChildParent />
    </div>
  )
}

export default Home;