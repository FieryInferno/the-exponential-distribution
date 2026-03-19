import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  isActive?: boolean
  onClick: () => void
}

const Button = ({ children, isActive = false, onClick }: ButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-md px-4 py-2 text-sm font-medium transition ${
        isActive
          ? 'bg-slate-900 text-white'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
      }`}
    >
      {children}
    </button>
  )
}

export default Button
