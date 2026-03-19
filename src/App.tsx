import { useState } from 'react'
import Header from './components/Header'
import Graph from './pages/Graph'
import Home from './pages/Home'
import type { Page } from './types'

const App = () => {
  const [page, setPage] = useState<Page>('home')

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6">
        <Header currentPage={page} onNavigate={setPage} />
        {page === 'home' ? <Home /> : <Graph />}
      </div>
    </div>
  )
}

export default App
