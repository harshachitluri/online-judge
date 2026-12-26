import React, { useEffect, useRef } from "react";

// Draw the ribbon once at display resolution. CSS handles the entrance motion.
function paintRibbon(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const scale = Math.min(window.devicePixelRatio, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.scale(scale, scale);

    const ink = getComputedStyle(canvas).color;
    ctx.strokeStyle = ink;
    for (let i = 0; i < 190; i++) {
        const t = i / 190;
        const offset = Math.sin(t * Math.PI);
        const ridge = Math.pow(Math.cos(t * 9), 14);
        ctx.lineWidth = i % 11 === 0 ? 1.25 : 0.65;
        ctx.globalAlpha = (0.07 + 0.52 * ridge) * offset;
        ctx.beginPath();
        ctx.moveTo(-1, height * (0.1 + t * 0.68));
        ctx.bezierCurveTo(
            width * 0.34, height * (0.82 + t * 0.35),
            width * 0.58, height * (1.1 - t * 0.04),
            width + 1, height * (0.7 - t * 0.76)
        );
        ctx.stroke();
    }
}

export default function SignalField() {
    const ref = useRef(null);
    useEffect(() => {
        const canvas = ref.current;
        const draw = () => paintRibbon(canvas);
        const observer = new ResizeObserver(draw);
        observer.observe(canvas);
        const theme = new MutationObserver(draw);
        theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
        return () => {
            observer.disconnect();
            theme.disconnect();
        };
    }, []);

    return <canvas className="signal-field" ref={ref} aria-hidden="true" />;
}
