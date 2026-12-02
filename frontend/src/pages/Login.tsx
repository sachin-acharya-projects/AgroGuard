import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <main className='min-h-screen flex flex-col md:flex-row overflow-hidden bg-surface'>
      {/* Left Column: Visual/Brand Side */}
      <section className='hidden md:flex md:w-[45%] furrow-gradient relative flex-col justify-between p-12 overflow-hidden'>
        {/* Decorative Grain Texture Overlay */}
        <div className='absolute inset-0 opacity-10 pointer-events-none bg-[url("https://www.transparenttextures.com/patterns/asfalt-dark.png")]'></div>
        <div className='relative z-10'>
          <div className='flex items-center gap-3'>
            <span className='material-symbols-outlined text-primary-fixed text-4xl'>
              potted_plant
            </span>
            <span className='font-headline font-black text-2xl tracking-tighter text-primary-fixed uppercase'>
              AgroGuard
            </span>
          </div>
          <div className='mt-24'>
            <h1 className='font-headline text-5xl lg:text-6xl font-black text-surface tracking-tight leading-[1.1]'>
              The Terra-Digital <br /> <span class='text-primary-fixed'>Archive.</span>
            </h1>
            <p className='mt-6 text-primary-fixed/80 text-lg max-w-md font-medium leading-relaxed'>
              Securely cataloging agricultural intelligence through precise data collection and
              field-level monitoring.
            </p>
          </div>
        </div>
        <div className='relative z-10 bg-surface-variant/10 backdrop-blur-xl p-8 rounded-xl border border-surface/10'>
          <div className='flex items-center gap-4 mb-4'>
            <div className='w-12 h-12 rounded-full overflow-hidden border-2 border-primary-fixed'>
              <img
                className='w-full h-full object-cover'
                src='https://lh3.googleusercontent.com/aida-public/AB6AXuBuoYBAh67aMuKcFtC80VFchys9SYVpXwa0_-vcCeayhvDQYty_-KlrKT-XBiE3lzec0uWcgctdVmOwjAA11aejP0AZApFA5ouRSmS0sehFCs-pnlnN-jpc6HiGce9TCKf7O8Tp6452eyK3Rwtkh1C_7DDTD-vKWQh1iHDbLe_-fpNrnHaG3WKMQyJegmTIGvSc2f1DBE0YWuaeS8OdfVoE-Mj-9FWVPI3yXp94Dfm6Dn116TuhL35hmRQLAYPXMlSSrHIxiblw9JTz'
                alt='Dr. Elena Vance'
              />
            </div>
            <div>
              <p className='text-surface font-bold'>Dr. Elena Vance</p>
              <p className='text-primary-fixed/70 text-[10px] font-black uppercase tracking-widest'>
                Lead Soil Scientist
              </p>
            </div>
          </div>
          <p className='text-surface/90 italic font-medium'>
            "The precision of AgroGuard's monitoring tools has fundamentally changed how we approach
            seasonal rotation."
          </p>
        </div>
        {/* Absolute positioned background element */}
        <div className='absolute -bottom-24 -right-24 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl'></div>
      </section>

      {/* Right Column: Login Form */}
      <section className='flex-1 flex flex-col justify-center items-center px-6 py-12 md:px-24'>
        <div className='w-full max-w-md'>
          {/* Mobile Branding */}
          <div className='md:hidden flex items-center justify-center gap-2 mb-12'>
            <span className='material-symbols-outlined text-primary text-3xl'>potted_plant</span>
            <span className='font-headline font-black text-xl tracking-tighter text-primary uppercase'>
              AgroGuard
            </span>
          </div>
          <div className='mb-10 text-center md:text-left'>
            <h2 className='font-headline text-3xl font-black text-primary tracking-tight'>
              Welcome Back
            </h2>
            <p className='text-secondary mt-2 font-medium'>
              Access your field intelligence and data archives.
            </p>
          </div>
          <form className='space-y-6'>
            {/* Email Field */}
            <div className='group'>
              <label
                className='block text-[10px] font-black uppercase tracking-[0.15em] text-outline mb-2 transition-colors group-focus-within:text-primary'
                htmlFor='email'
              >
                Email Address
              </label>
              <div className='relative'>
                <input
                  className='w-full bg-surface-container-highest/30 border-b-2 border-outline/20 px-0 py-3 text-on-surface placeholder:text-outline/40 focus:outline-none focus:border-primary focus:bg-surface-container-highest/50 transition-all font-bold'
                  id='email'
                  name='email'
                  placeholder='scientist@agroguard.com'
                  type='email'
                />
                <span className='material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-outline/40'>
                  alternate_email
                </span>
              </div>
            </div>
            {/* Password Field */}
            <div className='group'>
              <label
                className='block text-[10px] font-black uppercase tracking-[0.15em] text-outline mb-2 transition-colors group-focus-within:text-primary'
                htmlFor='password'
              >
                Password
              </label>
              <div className='relative'>
                <input
                  className='w-full bg-surface-container-highest/30 border-b-2 border-outline/20 px-0 py-3 text-on-surface placeholder:text-outline/40 focus:outline-none focus:border-primary focus:bg-surface-container-highest/50 transition-all font-bold'
                  id='password'
                  name='password'
                  placeholder='••••••••'
                  type='password'
                />
                <button
                  className='absolute right-0 top-1/2 -translate-y-1/2 text-outline/40 hover:text-primary transition-colors'
                  type='button'
                >
                  <span className='material-symbols-outlined'>visibility_off</span>
                </button>
              </div>
            </div>
            <div className='flex items-center justify-between py-2'>
              <label className='flex items-center cursor-pointer group'>
                <div className='relative'>
                  <input className='sr-only peer' type='checkbox' />
                  <div className='w-5 h-5 border-2 border-outline/30 rounded flex items-center justify-center peer-checked:bg-primary peer-checked:border-primary transition-all'>
                    <span className='material-symbols-outlined text-white text-[16px] hidden peer-checked:block'>
                      check
                    </span>
                  </div>
                </div>
                <span className='ml-3 text-sm font-bold text-secondary group-hover:text-primary transition-colors'>
                  Remember me
                </span>
              </label>
              <Link
                className='text-sm font-black text-primary hover:text-primary-container underline underline-offset-4 decoration-primary/20 transition-all'
                to='#'
              >
                Forgot password?
              </Link>
            </div>
            <button
              className='w-full furrow-gradient text-white font-headline font-black py-4 rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm'
              type='submit'
            >
              <span>Login</span>
              <span className='material-symbols-outlined text-[20px]'>arrow_forward</span>
            </button>
          </form>
          <div className='mt-12 pt-8 border-t border-outline/10 text-center'>
            <p className='text-secondary text-sm font-medium'>
              New to the archive?
              <Link
                className='ml-2 font-black text-primary hover:text-primary-container transition-colors uppercase tracking-wider text-xs'
                to='/register'
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
        {/* Subtle Decorative Bottom Element */}
        <footer className='mt-auto pt-12'>
          <div className='flex items-center gap-6 opacity-30'>
            <div className='h-px w-12 bg-outline'></div>
            <p className='text-[10px] font-headline uppercase tracking-[0.2em] font-black'>
              Secure Connection Verified
            </p>
            <div className='h-px w-12 bg-outline'></div>
          </div>
        </footer>
      </section>
    </main>
  );
}
