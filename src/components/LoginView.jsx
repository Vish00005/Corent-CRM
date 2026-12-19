import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import { EASE_OUT, DURATION_VIEW } from './motion/MotionPrimitives';

export default function LoginView({ concept, onSignIn }) {
  const [loginId, setLoginId] = useState('alex.rivera@thecorent-demo.com');
  const [password, setPassword] = useState('demo-password');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!loginId.trim() || !password.trim()) {
      setError('Enter your work email / Login ID and password.');
      return;
    }
    setError('');
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      onSignIn({
        name: loginId.includes('@')
          ? loginId
              .split('@')[0]
              .replace(/[._-]/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase())
          : 'Alex Rivera',
        role: 'BDE · Demo Workspace',
      });
    }, 450);
  };

  return (
    <div
      data-concept={concept}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden p-4"
      style={{ background: 'var(--bg-canvas-gradient)', color: 'var(--text-primary)' }}
    >
      {/* Ambient depth orbs for frosted glass refraction (neutral in dark mode) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div
          className="absolute -left-16 top-12 h-80 w-80 rounded-full blur-3xl"
          style={{
            background:
              concept === 'slate' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(13, 148, 136, 0.24)',
          }}
        />
        <div
          className="absolute right-8 top-1/4 h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              concept === 'slate' ? 'rgba(161, 161, 170, 0.04)' : 'rgba(200, 155, 60, 0.18)',
          }}
        />
        <div
          className="absolute bottom-8 left-1/3 h-80 w-80 rounded-full blur-3xl"
          style={{
            background:
              concept === 'slate' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(15, 23, 42, 0.16)',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: DURATION_VIEW, ease: EASE_OUT }}
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
          borderRadius: 'var(--radius-modal)',
          padding: 'var(--pad-modal)',
          boxShadow: 'var(--shadow-lg)',
          willChange: 'transform, opacity',
        }}
        className="relative z-10 w-full max-w-md border"
      >
        <div
          style={{
            borderRadius: 'var(--radius-modal-inner)',
            backgroundColor: 'var(--bg-surface)',
          }}
          className="p-5"
        >
          {/* Brand Header */}
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="TheCorent CRM"
                className="h-9 w-9 rounded-full object-contain"
              />
              <span className="text-base font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                TheCorent CRM
              </span>
            </div>

            <div
              className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
              }}
            >
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Callix Authenticated Access</span>
            </div>

            <h1 className="mt-3 text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
              Sign In to CRM
            </h1>
            <p className="mt-1 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Enter your work email or Login ID along with your password.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="login-id"
                className="mb-1.5 block text-[12px] font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                Work Email or Login ID
              </label>
              <input
                id="login-id"
                type="text"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="Enter your work email or Login ID"
                className="w-full border px-3 py-2.5 text-[13px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                  borderRadius: 'var(--radius-modal-inner)',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-[12px] font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                Password
              </label>
              <div className="relative flex items-center">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border py-2.5 pl-3 pr-16 text-[13px] outline-none"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-primary)',
                    borderRadius: 'var(--radius-modal-inner)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="tap-target absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-[12px] font-medium"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  <span>{showPassword ? 'Hide' : 'Show'}</span>
                </button>
              </div>
            </div>

            {error && (
              <p className="text-[12px] font-medium" style={{ color: 'var(--danger)' }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-press btn-accent hover-nudge flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-[13px] font-semibold"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="nudge-child h-4 w-4" strokeWidth={1.75} />
                </>
              )}
            </button>
          </form>

          {/* Help Box */}
          <div
            className="mt-5 rounded-lg border p-3 text-[12px] leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              Need help signing in?
            </div>
            <p className="mt-0.5">
              Your account automatically opens your assigned workspace. Forgot your password or new to the team? Contact your Admin or Head Admin.
            </p>
          </div>

          <p className="mt-4 text-center text-[11px]" style={{ color: 'var(--text-muted)' }}>
            TheCorent CRM · Secured by Callix Credentials © 2026
          </p>
        </div>
      </motion.div>
    </div>
  );
}
