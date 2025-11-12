import React from 'react';


interface TypeChildren{
   children : React.ReactNode
}

function Container({children} : TypeChildren){
  return (
    <div className='container mx-auto'>
      {children}
    </div>
  )
}

export default Container
