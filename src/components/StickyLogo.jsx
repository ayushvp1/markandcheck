"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function StickyLogo() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const footer = document.querySelector('footer');
            const footerRect = footer ? footer.getBoundingClientRect() : null;
            const isFooterVisible = footerRect ? footerRect.top < window.innerHeight : false;

            // Show logo when scrolled past one viewport height (hero section) AND footer is not visible
            if (window.scrollY > window.innerHeight - 100 && !isFooterVisible) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className={`fixed top-6 left-8 z-50 transition-all duration-500 pointer-events-none ${isVisible ? "opacity-90" : "opacity-0 -translate-y-4"
                }`}
        >
            <Link href="/" className="pointer-events-auto block">
                <div
                    className="h-16 w-48 bg-[#8B7355]"
                    style={{
                        maskImage: 'url("/img/newedit/Asset 4Markncheck White.png")',
                        maskSize: 'contain',
                        maskRepeat: 'no-repeat',
                        maskPosition: 'left',
                        WebkitMaskImage: 'url("/img/newedit/Asset 4Markncheck White.png")',
                        WebkitMaskSize: 'contain',
                        WebkitMaskRepeat: 'no-repeat',
                        WebkitMaskPosition: 'left'
                    }}
                />
            </Link>
        </div>
    );
}
