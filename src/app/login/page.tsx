'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/app/actions/auth';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Loader2, ArrowRight, Sparkles, Moon } from 'lucide-react';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  // 3D Parallax State for Left Panel
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);
  const translateX = useTransform(mouseXSpring, [-0.5, 0.5], ["-10px", "10px"]);
  const translateY = useTransform(mouseYSpring, [-0.5, 0.5], ["-10px", "10px"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    
    startTransition(async () => {
      const res = await loginAction(formData);
      if (res?.error) {
        setError(res.error);
      } else if (res?.role === 'admin') {
        router.push('/admin');
        router.refresh();
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#FCFBF7]">
      
      {/* Decorative Animated Background Elements */}
      <motion.div 
        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,#C7A66A_0%,transparent_60%)] opacity-10 blur-[80px] pointer-events-none"
      />
      
      <motion.div 
        animate={{ rotate: -360, scale: [1, 1.2, 1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,#292724_0%,transparent_60%)] opacity-5 blur-[60px] pointer-events-none"
      />

      <div className="w-full max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 min-h-screen lg:min-h-[800px] relative z-10 shadow-2xl rounded-none lg:rounded-[2rem] overflow-hidden my-0 lg:my-12">
        
        {/* Left Side: 3D Art / Branding */}
        <div 
          className="hidden lg:flex flex-col justify-between relative overflow-hidden bg-[#111] perspective-1000"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ perspective: "1200px" }}
        >
          {/* Base Background Image Layer (Deep Layer) */}
          <motion.div 
            className="absolute inset-0 bg-[url('/images/login-bg.jpg')] bg-cover bg-center scale-110"
            style={{ 
              rotateX, 
              rotateY, 
              x: translateX,
              y: translateY,
              transformStyle: "preserve-3d" 
            }}
          >
            {/* Shimmer Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-black/20 mix-blend-overlay"></div>
          </motion.div>

          {/* Vignette & Contrast Overlay (Static) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none z-10"></div>
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none z-10"></div>
          
          <div className="relative z-20 p-16 flex flex-col h-full justify-between">
            <motion.div 
              style={{ x: translateX, y: translateY, transformStyle: "preserve-3d" }}
              className="inline-flex items-center gap-2 text-xl font-serif tracking-widest text-[#C7A66A] drop-shadow-md"
            >
              <Moon className="w-5 h-5" />
              <span>PALM READING</span>
            </motion.div>
            
            <motion.div 
              style={{ x: translateX, y: translateY, transformStyle: "preserve-3d", translateZ: "40px" }}
              className="max-w-md mt-auto mb-12"
            >
              <h1 className="font-heading text-4xl leading-tight mb-6 text-[#FCFBF7] drop-shadow-xl">
                Return to your spiritual journey.
              </h1>
              <p className="text-[#E5DED0] font-light leading-relaxed mb-8 drop-shadow-md text-lg">
                "The universe is not outside of you. Look inside yourself; everything that you want, you already are."
              </p>
              <div className="flex items-center gap-4 text-[#C7A66A]">
                <Sparkles className="w-4 h-4" />
                <div className="w-12 h-[1px] bg-[#C7A66A]/50"></div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex flex-col justify-center p-8 sm:p-16 lg:p-24 bg-white z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-sm mx-auto"
          >
            <div className="mb-12">
              <h2 className="text-3xl font-heading text-[#292724] mb-3">Welcome Back</h2>
              <p className="text-[#8C8376] font-light">Enter your details to access your readings and reports.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium flex items-start gap-3"
                >
                  <div className="mt-0.5">⚠️</div>
                  <p>{error}</p>
                </motion.div>
              )}

              <div className="space-y-5">
                <div className="space-y-2 relative group">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-[#8C8376] ml-1">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full h-14 px-5 rounded-2xl bg-[#FCFBF7] border border-[#E5DED0] text-[#292724] outline-none transition-all focus:border-[#C7A66A] focus:ring-4 focus:ring-[#C7A66A]/10 hover:border-[#C7A66A]/50"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="space-y-2 relative group">
                  <div className="flex items-center justify-between ml-1">
                    <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-[#8C8376]">
                      Password
                    </label>
                    <Link href="#" className="text-xs text-[#C7A66A] hover:text-[#292724] transition-colors font-medium">
                      Forgot?
                    </Link>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="w-full h-14 px-5 rounded-2xl bg-[#FCFBF7] border border-[#E5DED0] text-[#292724] outline-none transition-all focus:border-[#C7A66A] focus:ring-4 focus:ring-[#C7A66A]/10 hover:border-[#C7A66A]/50"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full h-14 rounded-full bg-[#292724] hover:bg-[#1a1917] text-[#FCFBF7] font-semibold flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  
                  {isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <span className="flex items-center gap-2 relative z-10">
                      Sign In <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  )}
                </button>
              </div>

              <div className="text-center pt-6 text-sm text-[#8C8376]">
                Don't have an account yet?{' '}
                <Link href="/register" className="font-semibold text-[#292724] hover:text-[#C7A66A] transition-colors">
                  Create one
                </Link>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
