import { Link } from 'react-router-dom';
import { Globe, Mail, Camera, Heart, MapPin, Phone } from 'lucide-react';

const heading = { fontFamily: 'var(--font-heading)' };

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-stone-400 hover:bg-green-700 hover:text-white transition-all duration-300">
    {icon}
  </a>
);

const Footer = () => (
  <footer className="bg-stone-950 text-white">
    <div className="w-full px-4 md:px-8 lg:px-16 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        {/* Brand */}
        <div>
          <div className="flex items-center space-x-2 mb-5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-700 via-yellow-500 to-red-600 flex items-center justify-center">
              <Globe className="w-4 h-4 text-white" strokeWidth={1.5} />
            </div>
            <span className="text-xl font-bold" style={heading}>
              Visit<span style={{ color: 'var(--green-light)' }}>Ethiopia</span>
            </span>
          </div>
          <p className="text-stone-400 leading-relaxed mb-6 text-sm">
            Your gateway to authentic Ethiopian experiences. Ancient history, breathtaking landscapes, and warm hospitality await.
          </p>
          <div className="flex space-x-3">
            <SocialIcon icon={<Globe className="w-4 h-4" strokeWidth={1.5} />} />
            <SocialIcon icon={<Mail className="w-4 h-4" strokeWidth={1.5} />} />
            <SocialIcon icon={<Camera className="w-4 h-4" strokeWidth={1.5} />} />
            <SocialIcon icon={<Heart className="w-4 h-4" strokeWidth={1.5} />} />
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="font-bold text-base mb-5" style={heading}>Explore</h3>
          <ul className="space-y-3 text-stone-400 text-sm">
            {[
              ['Home', '/tourism'],
              ['Destinations', '/destinations'],
              ['Culture', '/culture'],
              ['Tours', '/tours'],
              ['Gallery', '/gallery'],
              ['Contact', '/contact'],
            ].map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="hover:text-green-500 transition-colors no-underline text-stone-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* About Ethiopia */}
        <div>
          <h3 className="font-bold text-base mb-5" style={heading}>About Ethiopia</h3>
          <ul className="space-y-3 text-stone-400 text-sm">
            {[
              ['History & Heritage', '/culture'],
              ['Culture & Traditions', '/culture'],
              ['Food & Cuisine', '/culture'],
              ['Coffee Origin', '/culture'],
            ].map(([label, to]) => (
              <li key={label}>
                <Link to={to} className="hover:text-green-500 transition-colors no-underline text-stone-400">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-base mb-5" style={heading}>Contact Us</h3>
          <ul className="space-y-4 text-stone-400 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" strokeWidth={1.5} />
              <span>Addis Ababa, Ethiopia<br />Bole District, Africa Avenue</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-green-500 flex-shrink-0" strokeWidth={1.5} />
              <span>info@travel-eth.com</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-green-500 flex-shrink-0" strokeWidth={1.5} />
              <span>+251 911 234 567</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* Ethiopian Flag Strip */}
    <div className="flex h-1">
      <div className="flex-1 bg-green-600" />
      <div className="flex-1 bg-yellow-500" />
      <div className="flex-1 bg-red-600" />
    </div>

    <div className="bg-black/40 py-5">
      <div className="w-full px-4 md:px-8 lg:px-16 flex flex-col md:flex-row justify-between items-center text-stone-500 text-xs gap-3">
        <p>© 2026 Visit Ethiopia. All rights reserved.</p>
        <div className="flex space-x-5">
          {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
            <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
