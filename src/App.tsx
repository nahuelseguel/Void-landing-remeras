import { Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/ProductPage'
import Checkout from './pages/Checkout'
import Auth from './pages/Auth'
import Info from './pages/Info'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalogo/:category?" element={<Catalog />} />
        <Route path="producto/:id" element={<ProductPage />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="cuenta" element={<Auth mode="login" />} />
        <Route path="registro" element={<Auth mode="register" />} />
        <Route path="recuperar" element={<Auth mode="recover" />} />
        <Route path="info/:slug" element={<Info />} />
        <Route path="*" element={<Info />} />
      </Route>
    </Routes>
  )
}
