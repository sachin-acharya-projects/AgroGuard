import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <main className='min-h-screen flex flex-col md:flex-row overflow-hidden bg-surface'>
      {/* Left Column: Visual/Brand Side */}
      <section className='hidden md:flex md:w-[45%] furrow-gradient relative flex-col justify-between p-12 overflow-hidden'>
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
              Join the <br /> <span class='text-primary-fixed'>Network.</span>
            </h1>
            <p className='mt-6 text-primary-fixed/80 text-lg max-w-md font-medium leading-relaxed'>
              Collaborate with global agronomists and secure your yield through collective
              intelligence.
            </p>
          </div>
        </div>
        <div className='absolute -bottom-24 -right-24 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl'></div>
      </section>

      {/* Right Column: Register Form */}
      <section className='flex-1 flex flex-col justify-center items-center px-6 py-12 md:px-24'>
        <div className='w-full max-w-md'>
          <div className='mb-10 text-center md:text-left'>
            <h2 className='font-headline text-3xl font-black text-primary tracking-tight'>
              Create Account
            </h2>
            <p className='text-secondary mt-2 font-medium'>
              Start cataloging your field diagnostics today.
            </p>
          </div>
          <form className='space-y-6'>
            {/* Name Field */}
            <div className='group'>
              <label
                className='block text-[10px] font-black uppercase tracking-[0.15em] text-outline mb-2 transition-colors group-focus-within:text-primary'
                htmlFor='name'
              >
                Full Name
              </label>
              <div className='relative'>
                <input
                  className='w-full bg-surface-container-highest/30 border-b-2 border-outline/20 px-0 py-3 text-on-surface placeholder:text-outline/40 focus:outline-none focus:border-primary focus:bg-surface-container-highest/50 transition-all font-bold'
                  id='name'
                  name='name'
                  placeholder='Dr. Jane Doe'
                  type='text'
                />
              </div>
            </div>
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
                  placeholder='jane@agroguard.com'
                  type='email'
                />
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
              </div>
            </div>
            <button
              className='w-full furrow-gradient text-white font-headline font-black py-4 rounded-xl shadow-lg shadow-primary/10 hover:shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm'
              type='submit'
            >
              <span>Register</span>
              <span className='material-symbols-outlined text-[20px]'>arrow_forward</span>
            </button>
          </form>
          <div className='mt-12 pt-8 border-t border-outline/10 text-center'>
            <p className='text-secondary text-sm font-medium'>
              Already have an account?
              <Link
                className='ml-2 font-black text-primary hover:text-primary-container transition-colors uppercase tracking-wider text-xs'
                to='/login'
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
