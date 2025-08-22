// src/components/ErrorMessage.jsx
import React from 'react'
export default function ErrorMessage({ children }) {
  return <p className="text-red-400">{children || 'Something went wrong.'}</p>
}
