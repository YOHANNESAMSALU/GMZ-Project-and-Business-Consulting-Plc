"use client"

import { animate, motion, useMotionValue, useTransform, useInView } from "motion/react"
import { useEffect, useRef } from "react"

export function AnimatedCounter({ value }) {

  const numericTarget = parseInt(value.replace(/[^0-9]/g, ""), 10) || 0


  const prefixMatch = value.match(/^[^0-9]+/)
  const prefix = prefixMatch ? prefixMatch[0] : ""

  const suffixMatch = value.match(/[^0-9]+$/)
  const suffix = suffixMatch ? suffixMatch[0] : ""

  const count = useMotionValue(0)
  const rounded = useTransform(() => Math.round(count.get()))
  
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, numericTarget, { 
        duration: 2, 
        ease: "easeOut" 
      })
      return () => controls.stop()
    }
  }, [isInView, numericTarget, count])

  return (
    <span ref={ref}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}
