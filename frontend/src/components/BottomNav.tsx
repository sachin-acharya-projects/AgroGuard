import { Link, useLocation } from 'react-router-dom';

export default function BottomNav() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: 'home' },
    { name: 'Analysis', path: '/analysis', icon: 'analytics' },
    { name: 'Treatments', path: '/treatments', icon: 'psychiatry' },
    { name: 'History', path: '/history', icon: 'history' },
  ];

  return (
    <nav className='md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-surface/70 backdrop-blur-xl border-t border-primary/10 shadow-[0_-4px_24px_rgba(0,0,0,0.04)] rounded-t-3xl'>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`flex flex-col items-center justify-center px-4 py-2 rounded-2xl transition-all ${
            location.pathname === item.path
              ? 'bg-primary text-white scale-105 shadow-lg shadow-primary/20'
              : 'text-secondary hover:text-primary'
          }`}
        >
          <span
            className='material-symbols-outlined'
            style={{
              fontVariationSettings: location.pathname === item.path ? "'FILL' 1" : "'FILL' 0",
            }}
          >
            {item.icon}
          </span>
          <span className='font-body text-[10px] font-bold uppercase tracking-wider mt-1'>
            {item.name}
          </span>
        </Link>
      ))}
    </nav>
  );
}
