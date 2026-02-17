import React from 'react'
import { motion } from 'motion/react'

const AnimatedButton = ({children}) => {
  return (
    <>
      <motion.button 
    whileHover={{scale: 1.05, y: -5}}
    whileTap={{scale: 0.9, y: 5}}
    transition={{type: "spring", stiffness: 300, damping: 50}}
    >{children}</motion.button>
    
    </>
  )
}

export default AnimatedButton
