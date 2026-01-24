import React from 'react';

const LiquidFilters = () => {
    return (
        <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }} aria-hidden="true">
            <defs>
                {/* Filter 1: Liquid Melt (Dynamic) */}
                <filter id="liquid-melt">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.015 0.015"
                        numOctaves="3"
                        result="noise"
                        seed="1"
                    >
                        {/* SMOOTHER ANIMATION: Slower duration, less drastic value changes */}
                        {/* This avoids the "back and forth" wavy look. It just gently flows. */}
                        <animate
                            attributeName="baseFrequency"
                            dur="20s"
                            values="0.015 0.015; 0.025 0.025; 0.015 0.015"
                            repeatCount="indefinite"
                        />
                    </feTurbulence>
                    <feDisplacementMap
                        in="SourceGraphic"
                        in2="noise"
                        scale="15"
                        xChannelSelector="R"
                        yChannelSelector="G"
                    />
                </filter>

                {/* Filter 2: Gooey Effect */}
                <filter id="gooey">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                    <feColorMatrix
                        in="blur"
                        mode="matrix"
                        values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                        result="goo"
                    />
                    <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                </filter>
            </defs>
        </svg>
    );
};

export default LiquidFilters;
