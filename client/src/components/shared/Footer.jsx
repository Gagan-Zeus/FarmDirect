import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-stone-100 w-full py-12 border-t-0">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-8 max-w-7xl mx-auto">
        <div className="col-span-1 md:col-span-1">
          <span className="font-headline font-extrabold text-green-800 text-2xl">FarmDirect</span>
          <p className="mt-4 text-stone-500 text-sm leading-relaxed">
            Cultivating Trust between those who feed the world and those who bring it to the table.
          </p>
        </div>

        <div>
          <h4 className="font-headline font-bold text-on-surface mb-6 text-sm uppercase tracking-widest">
            Platform
          </h4>
          <ul className="space-y-4">
            <li>
              <Link to="/about" className="text-stone-500 hover:text-green-600 transition-colors text-xs uppercase tracking-widest">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/help" className="text-stone-500 hover:text-green-600 transition-colors text-xs uppercase tracking-widest">
                Help Center
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="text-stone-500 hover:text-green-600 transition-colors text-xs uppercase tracking-widest">
                Pricing
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold text-on-surface mb-6 text-sm uppercase tracking-widest">
            Legal
          </h4>
          <ul className="space-y-4">
            <li>
              <Link to="/terms" className="text-stone-500 hover:text-green-600 transition-colors text-xs uppercase tracking-widest">
                Terms
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="text-stone-500 hover:text-green-600 transition-colors text-xs uppercase tracking-widest">
                Privacy
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-stone-500 hover:text-green-600 transition-colors text-xs uppercase tracking-widest">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-headline font-bold text-on-surface mb-6 text-sm uppercase tracking-widest">
            Newsletter
          </h4>
          <div className="flex flex-col gap-4">
            <p className="text-stone-500 text-xs">Stay updated with regional mandi rates.</p>
            <div className="flex bg-white rounded-xl overflow-hidden shadow-sm p-1">
              <input
                type="email"
                className="bg-transparent border-none focus:ring-0 text-sm px-4 flex-1"
                placeholder="Email address"
              />
              <button className="bg-primary text-white p-2 rounded-lg">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-stone-200 text-center">
        <p className="font-body text-xs uppercase tracking-widest text-stone-500">
          © 2024 FarmDirect. Cultivating Trust.
        </p>
      </div>
    </footer>
  )
}
