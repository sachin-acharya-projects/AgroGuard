import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className='min-h-screen'>
      {/* Hero Section */}
      <section className='relative w-full overflow-hidden pt-12 pb-24 px-6 md:px-12 max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-8 items-center'>
          <div className='col-span-12 md:col-span-7'>
            <span className='inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold tracking-widest uppercase mb-6'>
              Precision Intelligence
            </span>
            <h1 className='text-5xl md:text-7xl font-extrabold font-headline leading-[1.1] tracking-tighter text-primary mb-6'>
              AgroGuard
            </h1>
            <p className='text-xl md:text-2xl text-secondary font-light max-w-xl mb-10 leading-relaxed'>
              Image-Based plant disease detection. Curating the future of agricultural health
              through deep learning and botanical expertise.
            </p>
            <div className='flex flex-col sm:flex-row gap-4'>
              <Link
                to='/analysis'
                className='px-8 py-4 furrow-gradient text-white rounded-xl font-semibold shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2'
              >
                <span className='material-symbols-outlined'>upload_file</span>
                Upload Image
              </Link>
              <Link
                to='/history'
                className='px-8 py-4 bg-surface-container-high text-on-surface rounded-xl font-semibold hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2'
              >
                Explore Archive
                <span className='material-symbols-outlined'>arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className='col-span-12 md:col-span-5 relative'>
            <div className='aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-surface-container-low border-[12px] border-surface-container-lowest'>
              <img
                alt='Healthy green leaves'
                className='w-full h-full object-cover'
                src='https://lh3.googleusercontent.com/aida-public/AB6AXuSIXTx9er78fP_HPzy1zhQagQrTT7LGBYUmOCpwpEN1DBAIvpxgCGelQEzHramVj9itDbzkNuIPj1JtJ-MAuroRgjsPhvuvxNx_mz-_txRhs3guPTTcaTbVXUAmxOW72hkAdfGcL67_-9_nfR3yqiG6ANVC1jwotsdpiFbP2ml8vq450oNT0YbgQ8yjByVQYUEsLQXwGK-QeDSa4KPa4OLW4H6D0yY1WllOjzu9A74wsOqz-gRipha0g3JNYB-8ZBkYnVD5i6XvHWM'
              />
            </div>
            {/* Data Floating Overlay */}
            <div className='absolute -bottom-6 -left-12 p-6 bg-surface-variant/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 hidden lg:block'>
              <div className='flex items-center gap-4'>
                <div className='w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary'>
                  <span
                    className='material-symbols-outlined'
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    analytics
                  </span>
                </div>
                <div>
                  <p className='text-xs font-bold text-primary tracking-widest uppercase'>
                    Detection Rate
                  </p>
                  <p className='text-2xl font-headline font-extrabold'>99.2% Accuracy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className='bg-surface-container-low py-24 px-6 md:px-12'>
        <div className='max-w-7xl mx-auto'>
          <div className='mb-16'>
            <h2 className='text-3xl font-headline font-extrabold tracking-tighter text-primary mb-2'>
              How it works
            </h2>
            <p className='text-secondary font-medium'>From sensor to insight in seconds.</p>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
            {/* Step 1 */}
            <div className='group'>
              <div className='mb-6 h-1 w-24 bg-primary/20 group-hover:bg-primary transition-colors'></div>
              <span className='text-6xl font-headline font-extrabold text-primary/5 select-none block mb-4'>
                01
              </span>
              <h3 className='text-xl font-bold font-headline mb-4 flex items-center gap-2'>
                <span className='material-symbols-outlined text-primary'>photo_camera</span>
                Capture Image
              </h3>
              <p className='text-on-surface-variant leading-relaxed font-light'>
                Take a high-resolution photo of the affected plant foliage or stem using your
                mobile device or specialized drone sensor.
              </p>
            </div>
            {/* Step 2 */}
            <div className='group'>
              <div className='mb-6 h-1 w-24 bg-primary/20 group-hover:bg-primary transition-colors'></div>
              <span className='text-6xl font-headline font-extrabold text-primary/5 select-none block mb-4'>
                02
              </span>
              <h3 className='text-xl font-bold font-headline mb-4 flex items-center gap-2'>
                <span className='material-symbols-outlined text-primary'>neurology</span>
                ML Analysis
              </h3>
              <p className='text-on-surface-variant leading-relaxed font-light'>
                Our proprietary neural network scans for 400+ distinct pathogens, identifying
                patterns invisible to the naked eye.
              </p>
            </div>
            {/* Step 3 */}
            <div className='group'>
              <div className='mb-6 h-1 w-24 bg-primary/20 group-hover:bg-primary transition-colors'></div>
              <span className='text-6xl font-headline font-extrabold text-primary/5 select-none block mb-4'>
                03
              </span>
              <h3 className='text-xl font-bold font-headline mb-4 flex items-center gap-2'>
                <span className='material-symbols-outlined text-primary'>healing</span>
                Prescription
              </h3>
              <p className='text-on-surface-variant leading-relaxed font-light'>
                Receive a localized treatment plan, including organic alternatives and preventive
                measures to secure your yield.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section className='py-24 px-6 md:px-12 max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]'>
          <div className='md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-3xl p-10 flex flex-col justify-between border border-outline-variant/10 shadow-sm relative overflow-hidden'>
            <div className='relative z-10'>
              <h3 className='text-3xl font-headline font-extrabold tracking-tighter text-primary mb-4'>
                Field Mapping Integration
              </h3>
              <p className='text-secondary max-w-sm font-medium'>
                Overlay disease detection data directly onto your GPS-mapped farm boundaries.
              </p>
            </div>
            <div className='mt-8 rounded-2xl overflow-hidden h-48 bg-tertiary-container/10'>
              <img
                alt='Aerial farm map'
                className='w-full h-full object-cover opacity-60'
                src='https://lh3.googleusercontent.com/aida-public/AB6AXuCYdIbmgru34XsGM2TseefENIs9VddL4ZBghLVLcQgxo7WXO8Q4q0eakUQwSlsIC91-2lrAQSys5xDTiEwM-Gtp8z9d3TUEFu4IYYvuoSJTnXKoZuh-kqJtnnrjRbHdZgsUtsnmMTmfLqL1tOHZGfqdRzujy89Tiw-4f4KNfM7E-aOFXAe8oRE7JQ8KT610yBzfpoqIzkV0l3UL6BRuIzz1YMzLpyBVwOSgcXUnPdsOdQh5riwzirKczd7QPfHiJGi7l1m9SOkVE40f'
              />
            </div>
          </div>
          <div className='md:col-span-2 bg-gradient-to-r from-tertiary to-tertiary-container rounded-3xl p-8 text-white flex items-center justify-between'>
            <div>
              <h3 className='text-xl font-headline font-bold mb-2'>Real-time Alerts</h3>
              <p className='text-on-tertiary-container text-sm'>
                Instant notification when a new pathogen threat enters your region.
              </p>
            </div>
            <span className='material-symbols-outlined text-4xl opacity-50'>
              notifications_active
            </span>
          </div>
          <div className='bg-primary rounded-3xl p-8 text-white flex flex-col justify-center items-center text-center'>
            <span className='text-3xl font-bold font-headline mb-1'>15k+</span>
            <p className='text-primary-fixed text-xs uppercase tracking-widest'>Active Farmers</p>
          </div>
          <div className='bg-secondary-container rounded-3xl p-8 text-on-secondary-container flex flex-col justify-center items-center text-center'>
            <span className='text-3xl font-bold font-headline mb-1'>24/7</span>
            <p className='text-on-secondary-fixed-variant text-xs uppercase tracking-widest'>
              Support Access
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
