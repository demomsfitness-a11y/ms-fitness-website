/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';

interface LogoProps {
  className?: string;
  imageClassName?: string;
}

export default function Logo({ className = '', imageClassName = 'h-10 w-auto' }: LogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div id="text-logo-fallback" className={`flex items-center space-x-1 font-display font-extrabold tracking-wider ${className}`}>
        <span className="text-white text-xl">MS</span>
        <span className="text-red-600 text-xl">FITNESS</span>
      </div>
    );
  }

  return (
    <div id="image-logo-container" className={`flex items-center ${className}`}>
      <img
        src="/assets/logo.jpg"
        alt="MS Fitness Logo"
        className={`${imageClassName} object-contain transition-transform duration-300 hover:scale-105`}
        onError={() => setHasError(true)}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
