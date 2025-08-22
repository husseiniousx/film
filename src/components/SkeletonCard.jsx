// src/components/SkeletonCard.jsx
import React from 'react'
export default function SkeletonCard() {
  return (
    <div className="card animate-pulse">
      <div className="w-full aspect-[2/3] bg-gray-800" />
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-800 rounded w-3/4" />
        <div className="h-3 bg-gray-800 rounded w-1/2" />
      </div>
    </div>
  )
}
