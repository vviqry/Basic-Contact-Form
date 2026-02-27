import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import ContactInfo from '../components/ContactInfo';
import SuccessMessage from '../components/SuccessMessage';

function Home() {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-6 md:p-12">
      {/* Animated background */}
      <div className="fixed inset-0 bg-[#0a0a1a]">
        {/* Gradient mesh blobs */}
        <div
          className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.4) 0%, transparent 70%)',
            animation: 'float 20s ease-in-out infinite',
          }}
        />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
            animation: 'float-reverse 25s ease-in-out infinite',
          }}
        />
        <div
          className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, transparent 70%)',
            animation: 'float 15s ease-in-out infinite reverse',
          }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-6xl"
      >
        <div
          className="backdrop-blur-xl bg-white/[0.03] border border-white/[0.08] rounded-3xl shadow-2xl shadow-black/20"
          style={{ padding: '1rem' }}
        >
          <div
            className="grid md:grid-cols-2"
            style={{ gap: '1rem' }}
          >
            {/* Left: Contact Info */}
            <div
              className="border-b md:border-b-0 md:border-r border-white/[0.06]"
              style={{ padding: '0.75rem' }}
            >
              <ContactInfo />
            </div>

            {/* Right: Form or Success */}
            <div style={{ padding: '0.75rem' }}>
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <SuccessMessage
                    key="success"
                    onReset={() => setIsSuccess(false)}
                  />
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-1">
                      Kirim Pesan
                    </h2>
                    <p className="text-slate-500 text-sm mb-6">
                      Isi form di bawah dan saya akan segera membalas.
                    </p>
                    <ContactForm onSuccess={() => setIsSuccess(true)} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-slate-600 text-sm mt-6"
        >
          © {new Date().getFullYear()} Fikry Mutsaqoful Aulam. Built with React & Tailwind CSS.
        </motion.p>
      </motion.div>
    </div>
  );
}

export default Home;
