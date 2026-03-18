import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ProductListPage from './pages/Products/ProductListPage';
import './App.css'

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/products" element={<ProductListPage />} />
        </Routes>
      </DashboardLayout>
    </Router>
  )
}

export default App