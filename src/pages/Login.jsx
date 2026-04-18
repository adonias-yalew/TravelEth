import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

const EyeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const EyeOffIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);
const AlertIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="currentColor"
    style={{ flexShrink: 0 }}
  >
    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0zm0 12a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0-9a1 1 0 0 1 1 1v6a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1z" />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      const { user } = await authService.login(formData.email, formData.password);
      
      // Check user role and redirect accordingly
      const role = user?.user_metadata?.role || 'user';
      if (role === 'admin') {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      if (err.message?.includes("Email not confirmed")) {
        setError("Email not verified. Redirecting…");
        setTimeout(
          () => navigate("/verify", { state: { email: formData.email } }),
          1500,
        );
      } else {
        setError(err.message || "Invalid credentials. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white">
      {/* ── Left visual panel ── */}
      <div className="relative hidden lg:flex lg:w-1/2 xl:w-[55%] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80"
          alt="Beautiful Ethiopian travel destination"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/80 via-green-800/60 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-between p-10 text-white">
          {/* Logo */}
          <div className={`text-2xl font-bold tracking-tight ${fontHeading}`}>
            Travel<span>Eth</span>
          </div>

          {/* Trust chips */}
          <div className="flex flex-wrap gap-2 mt-4 static mt-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />★ 4.9 Rated
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              10k+ Travelers
            </div>
          </div>

          {/* Flag strip */}
          <div style={{ flex: 1 }} />

          {/* Tagline */}
          <div>
            <div className="flex flex-col rounded-lg overflow-hidden w-12 mb-5">
              <div className="h-1.5 bg-green-600" />
              <div className="h-1.5 bg-yellow-400" />
              <div className="h-1.5 bg-red-600" />
            </div>
            <h2 className={`text-3xl font-bold leading-tight mb-3 ${fontHeading}`}>
              Welcome Back,
              <br />
              Explorer
            </h2>
            <p className="text-white/80 text-lg font-light">
              Continue your journey through
              <br />
              the Land of Origins.
            </p>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md animate-fadeIn">
          {/* Mobile logo */}
          <div className={`text-2xl font-bold tracking-tight text-center mb-6 lg:hidden ${fontHeading}`}>
            Travel<span>Eth</span>
          </div>

          <h1 className={`text-3xl font-bold text-stone-900 mb-2 ${fontHeading}`}>Welcome back</h1>
          <p className="text-stone-500 mb-6">Sign in to your account to continue</p>

          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-4">
              <AlertIcon />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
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
              <div className="flex justify-between items-center mb-1">
                <Label htmlFor="password" className="text-stone-700">Password</Label>
                <Link
                  to="/forgot-password"
                  className="text-[#078930] text-sm font-semibold hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="pr-11"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex="-1"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-6">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 accent-green-600 cursor-pointer"
              />
              <label
                htmlFor="remember"
                className="text-sm text-stone-500 cursor-pointer"
              >
                Remember me
              </label>
            </div>

            <Button
              type="submit"
              variant="gradient"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>

          <p className="text-center text-sm text-stone-500 mt-6">
            Don't have an account?{" "}
            <Link to="/signup" className="text-green-600 font-semibold hover:underline">
              Create one
            </Link>
          </p>

          {/* Guest Access */}
          <div className="mt-6 pt-6 border-t border-stone-200">
            <p className="text-center text-sm text-stone-500 mb-3">Want to explore first?</p>
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => {
                authService.loginAsGuest();
                navigate("/tourism");
              }}
            >
              Continue as Guest
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
