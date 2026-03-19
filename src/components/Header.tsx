import Button from './Button'
import type { Page } from '../types'

type HeaderProps = {
  currentPage: Page
  onNavigate: (page: Page) => void
}

const Header = ({ currentPage, onNavigate }: HeaderProps) => {
  return (
    <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Exponential Distribution Explorer
      </h1>
      <p className="mt-2 text-center text-sm text-slate-600 sm:text-base">
        Understand waiting times, probability, and risk.
      </p>
      <nav className="mt-4 flex items-center justify-center gap-3" aria-label="Primary">
        <Button isActive={currentPage === 'home'} onClick={() => onNavigate('home')}>
          Home
        </Button>
        <Button isActive={currentPage === 'graph'} onClick={() => onNavigate('graph')}>
          Graph
        </Button>
      </nav>
    </header>
  )
}

export default Header