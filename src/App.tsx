import { Route, Routes } from 'react-router'
import ScrollToHash from './components/ScrollToHash'
import MainLayout from './layout/MainLayout'
import Main from './pages/Main'
import NotFound from './pages/NotFound'
import SectionPage from './pages/SectionPage'
import { pageSections } from './utils/routes'

function App() {
  return (
    <MainLayout>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<Main />} />
        {pageSections.map((section) => (
          <Route
            key={section.id}
            path={section.path}
            element={<SectionPage section={section} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  )
}

export default App
