import * as React from "react"

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode
}

export function Button({ children, className = "", ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`bg-[#6b4423] hover:bg-[#8b5e34] text-[#f5e6ca] px-4 py-2 rounded font-semibold transition ${className}`}
    >
      {children}
    </button>
  )
}
