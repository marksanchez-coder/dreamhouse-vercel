import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AIChatbot from './components/chat/AIChatbot';
import DashboardLayout from './layouts/DashboardLayout';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Property3D from './pages/Property3D';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import IntroVideo from './pages/IntroVideo';
import NotFound from './pages/NotFound';
import Overview from './pages/dashboard/Overview';
import Insights from './pages/dashboard/Insights';
import Transactions from './pages/dashboard/Transactions';
import Wallet from './pages/dashboard/Wallet';
import Investments from './pages/dashboard/Investments';
import MyProperties from './pages/dashboard/MyProperties';
import Placeholder from './pages/dashboard/Placeholder';

function MarketingLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-ink-950 text-ink-100">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="properties" element={<MyProperties />} />
          <Route path="investments" element={<Investments />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="insights" element={<Insights />} />
          <Route path="wallet" element={<Wallet />} />
          <Route
            path="settings"
            element={
              <Placeholder
                title="Settings"
                description="Profile, notifications, and security preferences coming soon."
                cta={{ to: '/dashboard', label: 'Back to overview' }}
              />
            }
          />
        </Route>

        <Route path="/property-3d" element={<Property3D />} />
        <Route path="/intro" element={<IntroVideo />} />

        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <AIChatbot />
    </Router>
  );
}

export default App;
