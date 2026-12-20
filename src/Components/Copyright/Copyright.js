import React from 'react'
import classes from './Copyright.module.css'
const Copyright = () => {
  return (
    <div className={classes.copyright}>
      &#169; {new Date().getFullYear()} Harshit Saxena
    </div>
  )
}

export default Copyright
