import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import AuthLayout from '../layout/AuthLayout'
import DashboardLayout from '../layout/DashboardLayout'
import Home from '../pages/Home'
import Products from '../pages/Products'
import ProductDetails from '../pages/ProductDetails'
import Collections from '../pages/Collections'
import Categories from '../pages/Categories'
import SearchResults from '../pages/SearchResults'
import Wishlist from '../pages/Wishlist'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Shipping from '../pages/Shipping'
import Payment from '../pages/Payment'
import OrderSuccess from '../pages/OrderSuccess'
import OrderFailed from '../pages/OrderFailed'
import TrackOrder from '../pages/TrackOrder'
import About from '../pages/About'
import Contact from '../pages/Contact'
import FAQ from '../pages/FAQ'
import PrivacyPolicy from '../pages/PrivacyPolicy'
import Terms from '../pages/Terms'
import RefundPolicy from '../pages/RefundPolicy'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPassword from '../pages/ResetPassword'
import OtpVerification from '../pages/OtpVerification'
import EmailVerification from '../pages/EmailVerification'
import Profile from '../pages/Profile'
import Orders from '../pages/Orders'
import AddressManagement from '../pages/AddressManagement'
import SavedCards from '../pages/SavedCards'
import NotificationsPage from '../pages/NotificationsPage'
import Reviews from '../pages/Reviews'
import RecentlyViewed from '../pages/RecentlyViewed'
import CompareProducts from '../pages/CompareProducts'
import Offers from '../pages/Offers'
import Blog from '../pages/Blog'
import BlogDetails from '../pages/BlogDetails'
import Lookbook from '../pages/Lookbook'
import Brands from '../pages/Brands'
import BrandDetails from '../pages/BrandDetails'
import Support from '../pages/Support'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'
import ErrorPage from '../pages/ErrorPage'
import Maintenance from '../pages/Maintenance'
import ComingSoon from '../pages/ComingSoon'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="products" element={<Products />} />
      <Route path="products/:id" element={<ProductDetails />} />
      <Route path="collections" element={<Collections />} />
      <Route path="categories" element={<Categories />} />
      <Route path="search" element={<SearchResults />} />
      <Route path="wishlist" element={<Wishlist />} />
      <Route path="cart" element={<Cart />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="shipping" element={<Shipping />} />
      <Route path="payment" element={<Payment />} />
      <Route path="order-success" element={<OrderSuccess />} />
      <Route path="order-failed" element={<OrderFailed />} />
      <Route path="track-order" element={<TrackOrder />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms" element={<Terms />} />
      <Route path="refund-policy" element={<RefundPolicy />} />
      <Route path="orders" element={<Orders />} />
      <Route path="profile" element={<Profile />} />
      <Route path="addresses" element={<AddressManagement />} />
      <Route path="saved-cards" element={<SavedCards />} />
      <Route path="notifications" element={<NotificationsPage />} />
      <Route path="reviews" element={<Reviews />} />
      <Route path="recently-viewed" element={<RecentlyViewed />} />
      <Route path="compare" element={<CompareProducts />} />
      <Route path="offers" element={<Offers />} />
      <Route path="blog" element={<Blog />} />
      <Route path="blog/:slug" element={<BlogDetails />} />
      <Route path="lookbook" element={<Lookbook />} />
      <Route path="brands" element={<Brands />} />
      <Route path="brands/:slug" element={<BrandDetails />} />
      <Route path="support" element={<Support />} />
      <Route path="error" element={<ErrorPage />} />
      <Route path="maintenance" element={<Maintenance />} />
      <Route path="coming-soon" element={<ComingSoon />} />
      <Route path="not-found" element={<NotFound />} />
      <Route path="*" element={<Navigate to="not-found" replace />} />
    </Route>

    <Route element={<AuthLayout />}>
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="forgot-password" element={<ForgotPassword />} />
      <Route path="reset-password" element={<ResetPassword />} />
      <Route path="otp-verification" element={<OtpVerification />} />
      <Route path="email-verification" element={<EmailVerification />} />
    </Route>

    <Route element={<DashboardLayout />}>
      <Route path="dashboard" element={<Dashboard />} />
    </Route>
  </Routes>
)

export default AppRoutes
