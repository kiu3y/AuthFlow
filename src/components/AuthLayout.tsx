import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  backgroundImage: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, backgroundImage }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt="Space background"
          className="w-full h-full object-cover opacity-50"
        />
      </div>
      <div className="bg-black/70 p-8 rounded-lg shadow-xl backdrop-blur-sm w-full max-w-md relative z-10">
        <div className="flex items-center gap-6">
          <div className="flex-1">
            <div className="flex flex-col items-center mb-6">
              <div className="logo-container">
                <div className="sparkle-container">
                  <div className="sparkle"></div>
                  <div className="sparkle"></div>
                  <div className="sparkle"></div>
                  <div className="sparkle"></div>
                  <div className="sparkle"></div>
                </div>
                <svg
                  className="logo"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M50 10 L90 50 L50 90 L10 50 Z"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    d="M30 30 L70 70 M30 70 L70 30"
                    stroke="url(#gradient)"
                    strokeWidth="4"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#60A5FA" />
                      <stop offset="100%" stopColor="#3B82F6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="text-blue-400 font-bold text-xl mt-2 mb-4">NKO's Group</h3>
              <h2 className="text-2xl font-bold text-white">{title}</h2>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
