import React from 'react'
import Navbar from './Navbar'
import Page1content from './Page1Content'
const section1 = (props) => {
  return (
    <div >
      <Navbar/>
        <Page1content users={props.users}/>
    </div>
  )
}

export default section1
