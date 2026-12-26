import React from "react";
import { Link } from "react-router-dom";

import { BRAND } from "../../config/brand";

export const Mark = ({ size = 26 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M12 3 0 16l12 13h7L7 16 19 3Z" fill="var(--signature)" />
        <path d="m21 3 11 13-11 13h-7l11-13L14 3Z" fill="var(--signature)" />
        <path d="M17 10 11.5 16l5.5 6 5.5-6Z" fill="var(--text-primary)" />
    </svg>
);

const Logo = ({ to = "/", size = 26, showWord = true, className = "" }) => (
    <Link to={to} className={`logo ${className}`} aria-label={`${BRAND.name} home`}>
        <Mark size={size} />
        {showWord && <span className="logo__word">{BRAND.wordmark}</span>}
    </Link>
);

export default Logo;
