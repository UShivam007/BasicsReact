import React from 'react'
import { useParams } from 'react-router'

const Param = () => {
    
    const {variable_name} = useParams();

  return (
    <div>
      <h3>Param :{name} </h3>
    </div>
  )
}

export default Param;
