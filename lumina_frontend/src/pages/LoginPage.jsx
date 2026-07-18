import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Username and password are required');
      return;
    }
    
    // Simulating authentication
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/upload');
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-margin-mobile bg-background">
      {/* Login Container */}
      <main className="w-full max-w-[440px] animate-in fade-in duration-700">
        
        {/* Surface 1 (Card) */}
        <div 
          className={`login-card bg-surface-container-lowest border rounded-lg p-stack-lg flex flex-col items-center transition-all ${
            isFocused ? 'border-primary/40 shadow-md' : 'border-outline-variant shadow-sm'
          }`}
        >
          {/* Logo Section */}
          <div className="flex items-center gap-stack-sm mb-stack-lg">
            <div className="bg-primary-fixed p-1 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[32px] !fill-current">
                monitoring
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">Lumina Data</h1>
          </div>

          {/* Header */}
          <div className="w-full mb-stack-lg text-center">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-1 font-semibold">Admin Login</h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Enter your credentials to access the data operations suite.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="w-full mb-4 p-3 bg-error-container text-on-error-container text-xs rounded border border-error/20">
              {error}
            </div>
          )}

          {/* Form */}
          <form className="w-full space-y-stack-md" onSubmit={handleSubmit}>
            
            {/* Username Field */}
            <div className="space-y-1">
              <label htmlFor="username" className="font-body-sm text-body-sm font-semibold text-secondary">
                Username
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                  person
                </span>
                <input 
                  type="text" 
                  id="username" 
                  name="username" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="admin_user" 
                  className="w-full pl-10 pr-4 py-2.5 bg-surface-bright border border-outline-variant rounded-lg font-body-md text-body-md transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label htmlFor="password" className="font-body-sm text-body-sm font-semibold text-secondary">
                  Password
                </label>
                <a href="#" className="font-label-md text-label-md text-primary hover:underline transition-all">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                  lock
                </span>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  id="password" 
                  name="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="••••••••" 
                  className="w-full pl-10 pr-10 py-2.5 bg-surface-bright border border-outline-variant rounded-lg font-body-md text-body-md transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-stack-sm pt-1">
              <input 
                type="checkbox" 
                id="remember" 
                className="w-4 h-4 text-primary rounded border-outline-variant focus:ring-primary/20 cursor-pointer"
              />
              <label htmlFor="remember" className="font-body-sm text-body-sm text-on-surface-variant cursor-pointer select-none">
                Remember Me
              </label>
            </div>

            {/* Primary Action */}
            <button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90 text-on-primary font-body-md text-body-md py-3 rounded-lg font-semibold transition-all shadow-sm active:scale-[0.98] mt-2 flex items-center justify-center gap-stack-sm cursor-pointer"
            >
              <span>Sign In</span>
              <span className="material-symbols-outlined text-[18px]">login</span>
            </button>

            {/* Divider */}
            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-outline-variant"></div>
              <span className="flex-shrink mx-4 font-label-md text-label-md text-outline uppercase tracking-wider">
                or continue with
              </span>
              <div className="flex-grow border-t border-outline-variant"></div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-stack-sm">
              <button 
                type="button" 
                className="flex items-center justify-center gap-stack-sm py-2.5 border border-outline-variant rounded-lg bg-surface-bright hover:bg-surface-container-low transition-all active:scale-[0.98] cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                <span className="font-body-sm font-semibold text-on-surface">Google</span>
              </button>
              <button 
                type="button" 
                className="flex items-center justify-center gap-stack-sm py-2.5 border border-outline-variant rounded-lg bg-surface-bright hover:bg-surface-container-low transition-all active:scale-[0.98] cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.78 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.88-3.12 1.87-2.38 5.98.48 7.13-.64 1.59-1.51 3.16-2.53 4.02zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"></path>
                </svg>
                <span className="font-body-sm font-semibold text-on-surface">Apple</span>
              </button>
            </div>
          </form>

          {/* Footer Links */}
          <div className="mt-stack-lg pt-stack-md border-t border-outline-variant w-full text-center">
            <p className="font-label-md text-label-md text-outline uppercase tracking-wider mb-2">
              Authorized Access Only
            </p>
            <div className="flex justify-center gap-6 text-on-surface-variant">
              <a href="#" className="font-body-sm text-body-sm hover:text-primary transition-colors">
                System Status
              </a>
              <a href="#" className="font-body-sm text-body-sm hover:text-primary transition-colors">
                Security Policy
              </a>
            </div>
          </div>
        </div>

        {/* Decorative Footer*/}
        <p className="text-center font-body-sm text-body-sm text-outline mt-4">
          © 2024 Lumina Data Operations Platform
        </p>
      </main>
    </div>
  );
}
