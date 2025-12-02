import React from 'react'

const ChildParent = () => {
  return (
    <div>
    <h3>Child - Parent</h3>
                                {/* Wrapping of component */}
    <Parent>
        
        <Child content="Apple"/>
        <Child content="Mango"/>
        <Child content="Banana"/>

    </Parent>
    </div>
  )
}

export default ChildParent;

const Parent =({children})=>{
    return(
    <div>
        <h3>Hello I'm Parent Component</h3>
        <ul>
            {children}
        </ul>
    </div>
    )
}

const Child = ({content})=>{
    return(
        <div>    
            <li>Child : { content }</li>
        </div>
    )
}

//Class based Component ...Depricate
//Functional based Component....