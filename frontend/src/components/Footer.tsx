import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className='w-full py-12 px-8 flex flex-col items-center gap-6 mt-auto bg-surface-container-low border-t border-primary/5'>
      <div className='font-headline font-black text-primary text-xl'>AgroGuard</div>
      <div className='flex gap-8 font-body text-xs font-medium text-secondary'>
        <Link to='#' className='opacity-70 hover:opacity-100 hover:underline transition-all'>
          Privacy
        </Link>
        <Link to='#' className='opacity-70 hover:opacity-100 hover:underline transition-all'>
          Terms
        </Link>
        <Link to='#' className='opacity-70 hover:opacity-100 hover:underline transition-all'>
          Support
        </Link>
      </div>
      <div className='font-body text-[10px] uppercase tracking-widest text-secondary opacity-50'>
        © 2024 AgroGuard Digital Archive. Cultivating Intelligence.
      </div>
    </footer>
  );
}
