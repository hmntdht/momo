import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router'
import Navbar from '../components/Navbar'
import ProtectedRoute from './ProtectedRoute'
import LoadingScreen from '../components/LoadingScreen'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Services = lazy(() => import('../pages/Services'))
const Contact = lazy(() => import('../pages/Contact'))
const Menu = lazy(() => import('../pages/Menu'))
const MenuDetails = lazy(() => import('../pages/MenuDetails'))
const AllergyAdvice = lazy(() => import('../pages/AllergyAdvice'))
const Cart = lazy(() => import('../pages/Cart'))
const Login = lazy(() => import('../components/Login'))
const Payment = lazy(() => import('../pages/Payment'))
const Profile = lazy(() => import('../pages/Profile'))
const NorFound = lazy(() => import('../pages/NorFound'))

const AppRoutes = () => {
  return (
    <div>
      <Navbar />

      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/menu/:id" element={<MenuDetails />} />
          <Route path="/allergy-advice" element={<AllergyAdvice />} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/not-found" element={<NorFound />} />
          <Route path="*" element={<NorFound />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default AppRoutes