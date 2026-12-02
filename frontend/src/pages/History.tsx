export default function History() {
  const historyItems = [
    {
      id: 'AG-4822',
      date: 'Oct 24, 2023 • 14:20',
      status: 'Resolved',
      disease: 'Early Blight',
      scientific: 'Alternaria solani',
      description:
        'Affecting Heirloom Tomato plot B-4. Treatment with organic copper fungicide was successful after 14 days.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2U5_S1gkfTrZP4BpcE5NdcYziiU7SH_ZbmzNpXt1B8RAPxziXUqvCClTKYMw2KzTCIL8eRKg8cRNoW0KCfEHEToKxXx6q0CGQn4szay_DfQiRTO1hxrtgtd29o0tKs62SD0JWKwQGWXiKFDt32NRlI-mwdOgu1_YFrSEHgQA5wEtTZcvYSUQCynxuv3mKl4qIqshSHZ4eQWdLPXiRM1UkkQxnNJqgsEThQ0bedrgPJ_w4TqlrW2bS9H4mJn4k3HHCEORpttN8lReE',
    },
    {
      id: 'AG-4910',
      date: 'Nov 02, 2023 • 09:15',
      status: 'Ongoing',
      disease: 'Powdery Mildew',
      scientific: 'Podosphaera xanthii',
      description:
        'Detected on English Cucumber foliage. Monitoring spread after initial neem oil application.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA19sfbziIlSeINCUIU_WCK7nYuldWYYhSzPUM7Zg8J4x6hm0-kncLFM_1bPPE_k2-PBbPASTm3ky2sQLDqKSnD1YXBP1RET9KapM-j2srbugB88ATB-PUKDZagfwQW4lZFMU2UHVeCv9r61MBwwIY8dDCit4SVAol1TqGVhS_0RjKBqSkoEjjtJMhugh-OefbzsDueudHue45UDDm0FC-fKe3kgvyvCJWMS11pqNlNXj-zORdjkLyguhqUDbwx2NzxBGH64X5SMuew',
    },
  ];

  return (
    <div className='max-w-7xl mx-auto px-6 py-8 md:py-12'>
      <section className='mb-12'>
        <span className='text-[10px] uppercase tracking-[0.2em] text-secondary font-black'>
          Phytosanitary Log
        </span>
        <h1 className='text-4xl md:text-5xl font-black text-primary tracking-tight mt-2'>
          History & Records
        </h1>
        <p className='text-secondary font-medium mt-2 max-w-xl'>
          A comprehensive chronological archive of your field health diagnostics, treatment
          responses, and environmental cycles.
        </p>
      </section>

      {/* Stats Mini */}
      <section className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12'>
        {[
          { label: 'Analyses Run', val: '128', icon: 'auto_awesome', color: 'bg-primary-fixed' },
          {
            label: 'Recovery Rate',
            val: '94%',
            icon: 'check_circle',
            color: 'bg-secondary-container',
          },
          { label: 'Ongoing Cases', val: '12', icon: 'eco', color: 'bg-tertiary-fixed' },
        ].map((stat) => (
          <div
            key={stat.label}
            className='bg-surface-container-low p-6 rounded-2xl flex items-center gap-4'
          >
            <div className={`${stat.color} p-3 rounded-full text-primary`}>
              <span className='material-symbols-outlined'>{stat.icon}</span>
            </div>
            <div>
              <div className='text-2xl font-black text-primary tracking-tight'>{stat.val}</div>
              <div className='text-[10px] uppercase tracking-widest text-secondary font-bold'>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* History Grid */}
      <section className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        {historyItems.map((item) => (
          <div
            key={item.id}
            className='bg-surface-container-lowest group hover:bg-surface-container-low transition-all duration-300 rounded-2xl overflow-hidden flex flex-col sm:flex-row shadow-sm'
          >
            <div className='w-full sm:w-48 h-48 sm:h-auto overflow-hidden relative'>
              <img
                src={item.img}
                alt={item.disease}
                className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
              />
              <div className='absolute top-3 left-3 bg-surface-container-lowest/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-black tracking-tighter uppercase'>
                ID: {item.id}
              </div>
            </div>
            <div className='p-6 flex flex-col justify-between flex-grow'>
              <div>
                <div className='flex justify-between items-start mb-2'>
                  <span className='text-[10px] font-bold text-secondary uppercase tracking-widest'>
                    {item.date}
                  </span>
                  <span
                    className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${
                      item.status === 'Resolved'
                        ? 'bg-primary-fixed text-on-primary-fixed-variant'
                        : 'bg-secondary-container text-on-secondary-container'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className='text-xl font-black text-primary leading-tight mb-1'>
                  {item.disease}
                </h3>
                <p className='text-xs text-secondary italic mb-2'>{item.scientific}</p>
                <p className='text-sm text-on-surface-variant line-clamp-2 font-medium leading-relaxed'>
                  {item.description}
                </p>
              </div>
              <div className='mt-4 pt-4 border-t border-outline/10 flex items-center justify-end'>
                <button className='text-primary font-black text-[10px] uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all'>
                  Full Record{' '}
                  <span className='material-symbols-outlined text-sm'>arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
