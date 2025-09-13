import { Navigate, Route, Routes } from 'react-router-dom'
import NavBar from './components/NavBar'
import Programmers from './components/Programmers'
import AboutUsPage from './pages/AboutUsPage'
import CoursesPage from './pages/CoursesPage'
import HomePage from './pages/HomePage'
import PageNotFound from './pages/PageNotFound'
import ProductsDetailsPage from './pages/ProductsDetailsPage'
import ProductsPage from './pages/ProductsPage'

function App() {
  //nested routes
  return (
    <div>
      <h1>React Course | Single Page Application(SPA)</h1>
      <NavBar />
      <Routes>
        <Route index="/" element={<HomePage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/landing" element={<Navigate to="/" replace />} />
        <Route path="/about-us" element={<AboutUsPage />}>
          <Route path="programmers" element={<Programmers />} />
        </Route>

        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductsDetailsPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  )
}

export default App
