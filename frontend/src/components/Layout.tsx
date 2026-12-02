import { Outlet } from 'react-router-dom';

import BottomNav from './BottomNav';
import Footer from './Footer';
import Header from './Header';

export default function Layout() {
  return (
    <div className='min-h-screen bg-surface flex flex-col font-body text-on-surface'>
      <Header />
      <main className='flex-grow'>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
