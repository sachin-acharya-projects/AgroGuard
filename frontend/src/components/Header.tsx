import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Analysis', path: '/analysis' },
    { name: 'Treatments', path: '/treatments' },
    { name: 'History', path: '/history' },
  ];

  return (
    <header className='sticky top-0 z-50 bg-surface border-b border-primary/5'>
      <nav className='max-w-7xl mx-auto px-6 h-16 flex justify-between items-center font-headline tracking-tighter'>
        <Link to='/' className='text-2xl font-bold text-primary'>
          AgroGuard
        </Link>

        <div className='hidden md:flex items-center gap-8'>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm transition-all py-1 px-1 ${
                location.pathname === item.path
                  ? 'text-primary font-bold border-b-2 border-primary'
                  : 'text-secondary hover:bg-surface-container-low'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className='flex items-center gap-4'>
          <button className='p-2 rounded-full hover:bg-surface-container-low transition-colors text-primary'>
            <span className='material-symbols-outlined'>dark_mode</span>
          </button>
          <Link
            to='/login'
            className='p-2 rounded-full hover:bg-surface-container-low transition-colors text-primary'
          >
            <span className='material-symbols-outlined'>account_circle</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
