import { useEffect } from 'react';
import { HashRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowRight, Scissors } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BooklyStoreProvider } from './hooks/useBooklyStore';
import { useTelegram } from './hooks/useTelegram';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { ServicesScreen } from './screens/ServicesScreen';
import { MastersScreen } from './screens/MastersScreen';
import { TimeScreen } from './screens/TimeScreen';
import { ConfirmScreen } from './screens/ConfirmScreen';
import { SuccessScreen } from './screens/SuccessScreen';
import { BookingsScreen } from './screens/BookingsScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { OwnerScreen } from './screens/OwnerScreen';

function PageTop() {
  const { isTelegram } = useTelegram();
  return <header className="app-topbar">
    <Link className="brand-lockup" to="/"><span className="brand-mark"><Scissors size={18} /></span><span><strong>BOOKLY</strong><small>BARBER HOUSE</small></span></Link>
    <div className="topbar-meta"><span className="open-indicator" />{isTelegram ? 'МИНИ-ПРИЛОЖЕНИЕ' : 'СТУДИЯ · МОСКВА'}</div>
    <Link className="topbar-action" to="/booking/service" aria-label="Записаться"><ArrowRight size={18} /></Link>
  </header>;
}

function RouteContent() {
  const location = useLocation();
  const hideNavigation = location.pathname.startsWith('/success/');
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [location.pathname]);
  return <>
    <PageTop />
    <AnimatePresence mode="wait"><motion.main key={location.pathname} className="app-content" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/booking/service" element={<ServicesScreen />} />
        <Route path="/booking/master" element={<MastersScreen />} />
        <Route path="/booking/time" element={<TimeScreen />} />
        <Route path="/booking/confirm" element={<ConfirmScreen />} />
        <Route path="/success/:id" element={<SuccessScreen />} />
        <Route path="/bookings" element={<BookingsScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="/owner" element={<OwnerScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.main></AnimatePresence>
    {!hideNavigation && <BottomNav />}
  </>;
}

export default function App() {
  return <HashRouter><BooklyStoreProvider><div className="app-frame"><RouteContent /></div></BooklyStoreProvider></HashRouter>;
}
