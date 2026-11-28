import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Scissors } from 'lucide-react';
import { BooklyStoreProvider } from './hooks/useBooklyStore';
import { useTelegram } from './hooks/useTelegram';
import { BottomNav } from './components/BottomNav';

const HomeScreen = lazy(() => import('./screens/HomeScreen').then((module) => ({ default: module.HomeScreen })));
const ServicesScreen = lazy(() => import('./screens/ServicesScreen').then((module) => ({ default: module.ServicesScreen })));
const MastersScreen = lazy(() => import('./screens/MastersScreen').then((module) => ({ default: module.MastersScreen })));
const TimeScreen = lazy(() => import('./screens/TimeScreen').then((module) => ({ default: module.TimeScreen })));
const ConfirmScreen = lazy(() => import('./screens/ConfirmScreen').then((module) => ({ default: module.ConfirmScreen })));
const SuccessScreen = lazy(() => import('./screens/SuccessScreen').then((module) => ({ default: module.SuccessScreen })));
const BookingsScreen = lazy(() => import('./screens/BookingsScreen').then((module) => ({ default: module.BookingsScreen })));
const ProfileScreen = lazy(() => import('./screens/ProfileScreen').then((module) => ({ default: module.ProfileScreen })));
const OwnerScreen = lazy(() => import('./screens/OwnerScreen').then((module) => ({ default: module.OwnerScreen })));

function ScreenLoading() {
  return <div className="screen-loading" role="status" aria-label="Загрузка экрана"><span>B.</span></div>;
}

function PageTop() {
  const { isTelegram } = useTelegram();
  return <header className="app-topbar">
    <Link className="brand-lockup" to="/"><span className="brand-mark"><Scissors size={18} /></span><span><strong>BOOKLY</strong><small>BARBER HOUSE</small></span></Link>
    <div className="topbar-meta"><span className="open-indicator" />{isTelegram ? 'МИНИ-ПРИЛОЖЕНИЕ' : 'СТУДИЯ · МОСКВА'}</div>
  </header>;
}

function RouteContent() {
  const location = useLocation();
  const hideNavigation = location.pathname.startsWith('/success/');
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  return <>
    <PageTop />
    <main key={location.pathname} className="app-content route-fade">
      <Suspense fallback={<ScreenLoading />}>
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
      </Suspense>
    </main>
    {!hideNavigation && <BottomNav />}
  </>;
}

export default function App() {
  return <HashRouter><BooklyStoreProvider><div className="app-frame"><RouteContent /></div></BooklyStoreProvider></HashRouter>;
}
