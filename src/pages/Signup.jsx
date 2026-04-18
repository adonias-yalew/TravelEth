import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PasswordChecklist from '../components/PasswordChecklist';
import { authService } from '../services/authService';
import { fontHeading } from '../styles/theme.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);
const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{ flexShrink: 0, marginTop: 1 }}>
    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 12a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0-9a1 1 0 0 1 1 1v6a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1z"/>
  </svg>
);

const validatePassword = (pwd) =>
  pwd.length >= 8 &&
  /[A-Z]/.test(pwd) &&
  /\d/.test(pwd) &&
  /[!@#$%^&*(),.?":{}|<>]/.test(pwd);

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', birthdate: '', location: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validatePassword(formData.password)) {
      setError('Please meet all password requirements.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const data = await authService.signup(formData.name, formData.email, formData.password, formData.birthdate, formData.location);
      if (data.user?.identities?.length === 0) {
        setError('Email already registered. Please sign in.');
      } else {
        navigate('/verify', { state: { email: formData.email } });
      }
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const passwordMismatch = formData.confirmPassword && formData.password !== formData.confirmPassword;

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white">
      {/* ── Left visual panel ── */}
      <div className="relative hidden lg:flex lg:w-1/2 xl:w-[55%] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80"
          alt="Scenic Ethiopian landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-green-800/60 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-between p-10 text-white">
          <div className={`text-2xl font-bold tracking-tight ${fontHeading}`}>
            Travel<span>Eth</span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              Free to Join
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              9 UNESCO Sites
            </div>
          </div>

          <div style={{ flex: 1 }} />

          <div>
            <div className="flex flex-col rounded-lg overflow-hidden w-12 mb-5">
              <div className="h-1.5 bg-green-600" />
              <div className="h-1.5 bg-yellow-400" />
              <div className="h-1.5 bg-red-600" />
            </div>
            <h2 className={`text-3xl font-bold leading-tight mb-3 ${fontHeading}`}>
              Begin Your<br />Journey Today
            </h2>
            <p className="text-white/80 text-lg font-light">
              Join thousands of explorers<br />discovering Ethiopia's wonders.
            </p>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md animate-fadeIn">
          <div className={`text-2xl font-bold tracking-tight text-center mb-6 lg:hidden ${fontHeading}`}>
            Travel<span>Eth</span>
          </div>

          <h1 className={`text-3xl font-bold text-stone-900 mb-2 ${fontHeading}`}>Create account</h1>
          <p className="text-stone-500 mb-6">Get started with your free account today</p>

          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
              <AlertIcon />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <Label htmlFor="name" className="text-stone-700">Full Name</Label>
              <Input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                autoComplete="name"
                required
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="birthdate" className="text-stone-700">Birth Date</Label>
              <Input
                id="birthdate"
                type="date"
                name="birthdate"
                value={formData.birthdate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="location" className="text-stone-700">Location</Label>
              <Input
                id="location"
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Addis Ababa, Ethiopia"
                autoComplete="address-level1"
                required
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="email" className="text-stone-700">Email address</Label>
              <Input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="password" className="text-stone-700">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  required
                  className="pr-11"
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1" onClick={() => setShowPassword(v => !v)} tabIndex="-1" aria-label="Toggle password visibility">
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              <PasswordChecklist password={formData.password} />
            </div>

            <div className="mb-4">
              <Label htmlFor="confirmPassword" className="text-stone-700">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  required
                  className={`pr-11 ${passwordMismatch ? 'border-red-300 bg-red-50' : ''}`}
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1" onClick={() => setShowConfirm(v => !v)} tabIndex="-1" aria-label="Toggle confirm password visibility">
                  {showConfirm ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
              {passwordMismatch && (
                <span className="text-red-500 text-xs mt-1 block">
                  Passwords don't match
                </span>
              )}
            </div>

            <Button type="submit" variant="gradient" className="w-full mt-2" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account…
                </>
              ) : 'Create account'}
            </Button>
          </form>

          <p className="text-center text-sm text-stone-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-green-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
