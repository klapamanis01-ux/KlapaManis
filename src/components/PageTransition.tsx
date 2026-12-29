'use client'
import React from 'react'

// Wrapper ringan tanpa fade/blur layar penuh supaya isi halaman langsung terlihat tajam.
// Koreografi animasi dikerjakan per elemen di dalam masing-masing komponen halaman.
export default function PageTransition({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}
