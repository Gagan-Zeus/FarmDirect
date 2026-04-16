import { Link } from 'react-router-dom'
import Navbar from '../../components/shared/Navbar'
import Footer from '../../components/shared/Footer'

export default function Landing() {
  return (
    <div className="bg-background font-body text-on-surface">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative px-6 py-20 md:py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="z-10">
              <span className="inline-block py-1 px-4 rounded-full bg-secondary-container text-on-secondary-container text-sm font-bold tracking-wide mb-6">
                DIRECT FROM BHARAT
              </span>
              <h1 className="font-headline font-black text-5xl md:text-7xl text-on-surface tracking-tight leading-[1.1] mb-8">
                Empowering Farmers,{' '}
                <span className="text-primary italic">Connecting Dealers.</span>
              </h1>
              <p className="text-lg text-on-surface-variant mb-10 max-w-lg leading-relaxed">
                Eliminate middlemen and unlock the true value of your harvest. India's most trusted digital mandi connecting verified producers with wholesale buyers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl text-lg shadow-lg shadow-primary/20 active:scale-95 transition-all text-center"
                >
                  Are you a Farmer or Dealer?
                </Link>
                <Link
                  to="/market-prices"
                  className="px-8 py-4 bg-surface-container-high text-primary font-bold rounded-xl text-lg hover:bg-surface-container-highest transition-all text-center"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-fixed/30 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-tertiary-fixed/30 rounded-full blur-3xl"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  alt="Professional farming"
                  className="w-full h-[500px] object-cover"
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format&fit=crop&q=60"
                />
                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-white/20">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-white">
                      <span className="material-symbols-outlined icon-filled">verified</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-tertiary uppercase tracking-widest">
                        Verified Producer
                      </p>
                      <p className="font-headline font-bold text-on-surface">Rajesh Kumar, Nashik</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Propositions */}
        <section className="py-24 px-6 bg-surface-container-low">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-headline font-extrabold text-4xl text-on-surface mb-4">
                The Future of Agriculture
              </h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">
                Building transparency into the supply chain with technology tailored for the Indian landscape.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
              {/* Feature 1 */}
              <div className="md:col-span-3 bg-surface-container-lowest p-8 rounded-[1.5rem] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-primary text-3xl">groups</span>
                  </div>
                  <h3 className="font-headline font-bold text-2xl mb-4">
                    No Middlemen
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Sell directly to wholesale buyers. Keep 100% of your profits without commissions or hidden broker fees.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="md:col-span-3 bg-surface-container-lowest p-8 rounded-[1.5rem] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-tertiary/10 flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-tertiary text-3xl">verified_user</span>
                  </div>
                  <h3 className="font-headline font-bold text-2xl mb-4">
                    Verified Profiles
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Every farmer and dealer undergoes a multi-step verification process to ensure security and trust.
                  </p>
                </div>
                <div className="mt-8 flex gap-2">
                  <span className="inline-flex items-center gap-1 py-1 px-3 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-full">
                    <span className="material-symbols-outlined text-sm">check_circle</span> KYC Verified
                  </span>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-[1.5rem] shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-green-700 text-3xl">trending_up</span>
                </div>
                <h3 className="font-headline font-bold text-xl mb-4">
                  Live Prices
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Real-time Mandi rates across 500+ locations in India. Know the value before you sell.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-[1.5rem] shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-blue-700 text-3xl">chat</span>
                </div>
                <h3 className="font-headline font-bold text-xl mb-4">
                  Direct Chat
                </h3>
                <p className="text-on-surface-variant text-sm">
                  Negotiate deals directly with secure messaging and real-time notifications.
                </p>
              </div>

              {/* Stats */}
              <div className="md:col-span-2 bg-primary text-white p-8 rounded-[1.5rem] shadow-lg flex items-center justify-center text-center">
                <div>
                  <h3 className="font-headline font-extrabold text-3xl mb-2">25k+</h3>
                  <p className="text-primary-fixed text-sm uppercase tracking-widest font-bold">
                    Verified Dealers
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-headline font-black text-4xl text-on-surface mb-6">
                Crop Availability Map
              </h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                Dealers can browse harvest availability in real-time across different regions. Filter by crop type, quality, and harvest date.
              </p>
              <ul className="space-y-4">
                {['Heatmaps of upcoming harvests', 'Logistics planning tools', 'Regional price trends'].map(
                  (feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary icon-filled">
                        check_circle
                      </span>
                      <span className="font-semibold">{feature}</span>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div className="bg-surface-container-high p-4 rounded-[2rem] shadow-inner relative group">
              <div className="rounded-[1.5rem] overflow-hidden aspect-video bg-surface-container shadow-lg relative">
                <img
                  alt="Digital Map"
                  className="w-full h-full object-cover opacity-80"
                  src="https://images.unsplash.com/photo-1524661135-423995b7a7d6?w=800&auto=format&fit=crop&q=60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/40 to-transparent"></div>
                <Link
                  to="/map"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur px-6 py-3 rounded-full shadow-xl flex items-center gap-3 hover:bg-white transition-colors"
                >
                  <span className="material-symbols-outlined text-primary icon-filled">location_on</span>
                  <span className="font-bold text-on-surface">Explore Local Listings</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 bg-surface">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-green-900 to-primary-container p-12 md:p-20 rounded-[3rem] text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <h2 className="font-headline font-black text-4xl md:text-5xl mb-8 relative z-10">
              Ready to Harvest Your Growth?
            </h2>
            <p className="text-primary-fixed mb-12 text-lg relative z-10 opacity-90">
              Join 500,000+ farmers and dealers who are revolutionizing the Indian food supply chain.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link
                to="/register"
                className="px-10 py-5 bg-white text-primary font-black rounded-2xl text-xl hover:bg-surface-container-lowest transition-all shadow-xl"
              >
                Get Started Now
              </Link>
              <Link
                to="/contact"
                className="px-10 py-5 bg-transparent border-2 border-white/30 text-white font-black rounded-2xl text-xl hover:bg-white/10 transition-all"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
