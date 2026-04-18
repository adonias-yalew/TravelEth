import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

const Verify = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email || '';

  const [email, setEmail] = useState(emailFromState);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    // Check if user is already verified by checking session
    const checkSession = async () => {
      const session = await authService.getSession();
      if (session) {
        setIsVerified(true);
        setTimeout(() => navigate('/tourism'), 2000);
      }
    };
    checkSession();
  }, [navigate]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleResend = async () => {
    if (!email) {
      setError('Please enter your email');
      return;
    }

    if (resendTimer > 0) return;

    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      await authService.resendVerification(email);
      setSuccess('Verification email sent! Check your inbox.');
      setResendTimer(60);
    } catch (err) {
      setError(err.message || 'Failed to send verification email.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isVerified) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-stone-50 p-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>
          <h1 className={`text-2xl font-bold text-stone-900 mb-2 ${fontHeading}`}>Email Verified!</h1>
          <p className="text-stone-500 mb-4">
            Redirecting you to the tourism page...
          </p>
          <div className="w-6 h-6 border-2 border-stone-300 border-t-green-600 rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-stone-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M2 6l10 7 10-7" />
            </svg>
          </div>
          <h1 className={`text-2xl font-bold text-stone-900 mb-1 ${fontHeading}`}>Verify your email</h1>
          <p className="text-stone-500">We've sent a verification link to your inbox</p>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 12a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0-9a1 1 0 0 1 1 1v6a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1z"/>
            </svg>
            {error}
          </div>
        )}

        {success && (
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-4">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm4 6.5L7 11.5 4 8.5l1-1 2 2 4-4 1 1z"/>
            </svg>
            {success}
          </div>
        )}

        <div className="bg-stone-50 rounded-xl p-5 mb-6 text-center">
          <p className="text-sm text-stone-500 mb-1">
            Verification link sent to:
          </p>
          <p className="text-base font-semibold text-stone-900">
            {email || 'your email address'}
          </p>
        </div>

        <div className="mb-4">
          <Label htmlFor="email" className="text-stone-700">Email</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <Button
          type="button"
          onClick={handleResend}
          variant="gradient"
          className="w-full mb-4"
          disabled={isLoading || resendTimer > 0}
        >
          {isLoading ? (
            <>
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </>
          ) : resendTimer > 0 ? (
            `Resend in ${resendTimer}s`
          ) : (
            'Resend verification email'
          )}
        </Button>

        <div className="text-center text-sm text-stone-500">
          Already verified?{' '}
          <Link to="/login" className="text-green-600 font-semibold hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Verify;
