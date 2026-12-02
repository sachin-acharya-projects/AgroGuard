export default function Treatments() {
  return (
    <div class='max-w-7xl mx-auto px-6 py-12 mb-24'>
      <section class='mb-16'>
        <div class='flex flex-col md:flex-row gap-12 items-end'>
          <div class='flex-1'>
            <div class='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container mb-6'>
              <span class='material-symbols-outlined text-sm'>warning</span>
              <span class='text-[10px] font-bold uppercase tracking-widest'>Pathogen Alert</span>
            </div>
            <h1 class='text-5xl md:text-6xl font-extrabold font-headline text-primary tracking-tight leading-none mb-6'>
              Treatments for <span class='italic text-secondary font-medium'>Late Blight</span>
            </h1>
            <p class='text-lg text-secondary max-w-2xl leading-relaxed font-light'>
              Phytophthora infestans identified in Sector 4B. This aggressive oomycete requires
              immediate intervention to prevent total crop failure. Follow the tactical archive below
              for curative and preventative protocols.
            </p>
          </div>
          <div class='w-full md:w-1/3 aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-surface-container-low border border-outline-variant/10'>
            <img
              className='w-full h-full object-cover grayscale-[20%] contrast-[1.1]'
              src='https://lh3.googleusercontent.com/aida-public/AB6AXuDIM1ApKI-6PAYhbvLiG8WX7siu_J74bMi5klfPY7uy5xnTna1fph9RhvcuC9DyFrQiHMialy9VuV6wmmWWpe77Yk-GVnEC_7h90WsFiqHdtLhAl44M-B3S7vZRLT5JRrLMj-12496sEt-eRN3uEgPL_koyWUe2yg3KgyF6bVwEAd0UeBn4wGKWqPAwUA9bUZz27tyru9eQf_vbiQh2XTZQlMtrR5wpEqMzHXeq7SmCRHLUmTUDhMlQwGB8qEHZofmnt27YIm7fjuqu'
              alt='Late Blight'
            />
          </div>
        </div>
      </section>

      <div class='grid grid-cols-1 lg:grid-cols-12 gap-8'>
        {/* Column 1: Immediate & Step-by-Step (The Execution) */}
        <div class='lg:col-span-7 flex flex-col gap-8'>
          <div class='bg-surface-container-low rounded-xl p-8 border-l-4 border-error'>
            <h2 class='text-xl font-headline font-bold text-primary mb-6 flex items-center gap-3'>
              <span class='material-symbols-outlined text-error'>priority_high</span>
              Immediate Actions
            </h2>
            <div class='space-y-6'>
              {[
                {
                  t: 'Containment & Pruning',
                  d: 'Remove all infected foliage during dry conditions. Do not compost; bag and dispose of away from the field.',
                },
                {
                  t: 'Isolation Buffer',
                  d: 'Establish a 5-meter quarantine zone around the affected cluster. Avoid moving equipment through this zone.',
                },
                {
                  t: 'Hydration Shift',
                  d: 'Cease overhead irrigation immediately. Switch to drip tape to keep foliage bone-dry.',
                },
              ].map((step, i) => (
                <div key={i} class='flex gap-6 group'>
                  <div class='flex-shrink-0 w-10 h-10 rounded-full furrow-gradient flex items-center justify-center text-white font-bold font-headline shadow-lg'>
                    {i + 1}
                  </div>
                  <div>
                    <h3 class='font-bold text-on-surface mb-1'>{step.t}</h3>
                    <p class='text-sm text-on-surface-variant'>{step.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div class='bg-surface-container-lowest rounded-xl p-8 shadow-sm'>
            <div class='flex items-center gap-8 mb-8 border-b border-outline-variant/10 pb-4'>
              <button class='text-primary font-bold border-b-2 border-primary pb-4 -mb-[18px] text-sm tracking-wide'>
                ORGANIC PROTOCOL
              </button>
              <button class='text-on-surface-variant hover:text-primary transition-colors text-sm tracking-wide pb-4 -mb-[18px]'>
                CHEMICAL CONTROL
              </button>
            </div>
            <div class='grid md:grid-cols-2 gap-8'>
              <div class='flex flex-col gap-4'>
                <div class='aspect-video rounded-lg overflow-hidden bg-surface-container'>
                  <img
                    className='w-full h-full object-cover'
                    src='https://lh3.googleusercontent.com/aida-public/AB6AXuD1pxKAyM98okZ-NOp60-z3rF6Hw6Eft1VOiYB-pnDvhiH9xBfR3QS2218TdnWAZfAncluhqrCsQxItE5Xhe9h4HKJeCUhmgtpUacehWwp0m2uHIRpK0cc7cyF21J8nrKjEAc0ilj0DXPprYF03LMdaItLcey2yUarq3Ghlw7WBBNQRvRWNkOWcYZy1J45531WWTwfSAv_jih4ZPZXmvxv8tDFHtMBNdlYNsboJbiCYPdfnYGf9b4zMv7ET2-qOSWwcIv1HicEKbV8Z'
                    alt='Copper Solution'
                  />
                </div>
                <h4 class='font-headline font-bold text-primary'>Copper-Based Solutions</h4>
                <p class='text-xs text-on-surface-variant leading-relaxed'>
                  Apply OMRI-listed liquid copper fungicide every 7 days. Ensure full coverage of
                  both upper and lower leaf surfaces.
                </p>
                <span class='text-[10px] font-bold text-secondary uppercase tracking-widest'>
                  Efficiency: High
                </span>
              </div>
              <div class='flex flex-col gap-4'>
                <div class='aspect-video rounded-lg overflow-hidden bg-surface-container'>
                  <img
                    className='w-full h-full object-cover'
                    src='https://lh3.googleusercontent.com/aida-public/AB6AXuDVvXB9YJJWKDre2U-pIifIao1QyPNA1IJMFxnVRjAQkG1sB1N968MYeeNp0O4JU0iAeK6_xaQaYRmmQW4PjTGhwF0G4nQrFBT12EXhNET6FR_Lh_WDpyRa0Bh-YKKHZ2J386uv-1K1xs3NJLlQlN9tZRCfSA_4ti2_mMjodTINJVjhqWiiqGuvmF6t4nPpdAYoKkEsBV9D_cePsDrGjfeZl_sAhe-HbX-dDpRmBCOiFAmERysWhsvB8lmOuMqIjbORG9s1aQJZHdM0'
                    alt='Bacillus'
                  />
                </div>
                <h4 class='font-headline font-bold text-primary'>Bacillus subtilis (Serenade)</h4>
                <p class='text-xs text-on-surface-variant leading-relaxed'>
                  Biological fungicide that colonizes plant surfaces to prevent spore germination.
                  Best used as a preventative rotational tool.
                </p>
                <span class='text-[10px] font-bold text-secondary uppercase tracking-widest'>
                  Efficiency: Moderate
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Prevention & Archive (The Strategy) */}
        <div class='lg:col-span-5 flex flex-col gap-8'>
          {/* Future Prevention Card */}
          <div class='bg-tertiary text-on-tertiary rounded-xl p-8 relative overflow-hidden shadow-xl'>
            <div class='relative z-10'>
              <h2 class='text-xl font-headline font-bold mb-6'>Long-Term Prevention</h2>
              <ul class='space-y-6'>
                {[
                  {
                    t: 'Strategic Crop Rotation',
                    d: 'Implement a 3-year cycle. Avoid planting Solanaceae in Sector 4B until 2027.',
                    icon: 'rebase_edit',
                  },
                  {
                    t: 'Resistant Cultivars',
                    d: "Switch to 'Iron Lady' or 'Mountain Merit' tomato varieties for the next planting season.",
                    icon: 'verified',
                  },
                  {
                    t: 'Airflow Architecture',
                    d: 'Increase row spacing to 24 inches to facilitate rapid leaf drying during high humidity.',
                    icon: 'air',
                  },
                ].map((item, i) => (
                  <li key={i} class='flex items-start gap-4'>
                    <span class='material-symbols-outlined text-tertiary-fixed-dim'>
                      {item.icon}
                    </span>
                    <div>
                      <span class='block font-bold text-sm'>{item.t}</span>
                      <span class='block text-xs opacity-70 mt-1 font-light'>{item.d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div class='absolute -bottom-10 -right-10 w-48 h-48 bg-tertiary-container rounded-full opacity-20 blur-3xl'></div>
          </div>

          {/* Historical Context Side-Car */}
          <div class='bg-surface-container-high rounded-xl p-6'>
            <h3 class='text-xl font-headline font-bold text-primary mb-4'>Historical Context</h3>
            <div class='space-y-4'>
              <div class='p-4 bg-surface-container-low rounded-lg'>
                <div class='flex justify-between items-center mb-1'>
                  <span class='text-xs font-bold text-primary'>Prevalence</span>
                  <span class='text-xs text-secondary font-medium'>22% Area Impact</span>
                </div>
                <div class='w-full bg-surface-container-highest h-1 rounded-full overflow-hidden'>
                  <div class='bg-primary h-full w-[22%]'></div>
                </div>
              </div>
              <p class='text-[13px] text-on-surface-variant leading-relaxed italic font-light'>
                "Last recorded outbreak in this region was July 2019. Spore counts are currently
                rising due to consistent evening fog."
              </p>
            </div>
          </div>

          {/* Step Diagram */}
          <div class='p-8 border border-outline-variant/20 rounded-xl flex flex-col items-center'>
            <h3 class='text-xl font-headline font-bold text-primary mb-6'>
              Spore Lifecycle Awareness
            </h3>
            <div class='w-full flex justify-between items-center px-4'>
              <div class='flex flex-col items-center gap-2'>
                <span
                  class='material-symbols-outlined text-primary'
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  water_drop
                </span>
                <span class='text-[11px] text-center font-medium'>
                  Free Moisture
                  <br />
                  (4-8 hrs)
                </span>
              </div>
              <div class='h-[1px] flex-1 bg-outline-variant/30 mx-2 relative'>
                <div class='absolute -top-1 right-0 w-2 h-2 border-t border-r border-outline-variant rotate-45'></div>
              </div>
              <div class='flex flex-col items-center gap-2'>
                <span
                  class='material-symbols-outlined text-primary'
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  microbiology
                </span>
                <span class='text-[11px] text-center font-medium'>
                  Spore
                  <br />
                  Germination
                </span>
              </div>
              <div class='h-[1px] flex-1 bg-outline-variant/30 mx-2 relative'>
                <div class='absolute -top-1 right-0 w-2 h-2 border-t border-r border-outline-variant rotate-45'></div>
              </div>
              <div class='flex flex-col items-center gap-2'>
                <span
                  class='material-symbols-outlined text-error'
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  cancel
                </span>
                <span class='text-[11px] text-center font-medium'>
                  Tissue
                  <br />
                  Death
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
