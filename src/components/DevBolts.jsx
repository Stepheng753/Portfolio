import { useEffect, useRef } from "react";

const BURSTS = [2, 3, 3, 2]; // bolts per burst
const BURST_GAP = 650; // ms between bursts
const TRAVEL = 320; // ms for a bolt to cross the button
const LIFE = TRAVEL + 300; // including its fading tail

const rand = (min, max) => min + Math.random() * (max - min);

// Fractal line: split at the midpoint, push it sideways, repeat on each half with a smaller push.
// The slow falloff keeps fine crackle on top of the long, sweeping bends.
const fractal = (a, b, push, depth) => {
    if (depth === 0) return [a, b];
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + rand(-push, push) };
    return [...fractal(a, mid, push / 1.7, depth - 1).slice(0, -1), ...fractal(mid, b, push / 1.7, depth - 1)];
};

// A long bright strand with hair-thin filaments peeling off it, trailing backwards
const makeBolt = (w, h, lane) => {
    const y = h * lane + rand(-2, 2);
    const main = fractal({ x: -4, y }, { x: w + 4, y: y + rand(-6, 6) }, h * 0.22, 7);
    const forks = Array.from({ length: 5 }, () => {
        const from = main[Math.floor(rand(30, main.length - 1))];
        const to = { x: from.x - rand(10, 26), y: from.y + rand(-8, 8) };
        return fractal(to, from, 2.5, 5);
    });
    return { main, forks };
};

const stroke = (ctx, points, color, width, blur) => {
    ctx.beginPath();
    points.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.shadowColor = "#ff5a00";
    ctx.shadowBlur = blur;
    ctx.stroke();
};

// Lightning behind the label of its parent element, while that element is hovered or focused
export default function DevBolts() {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const host = canvas.parentElement;
        const ctx = canvas.getContext("2d");
        if (!ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;
        let bolts = [];
        let burst = 0;
        let nextBurst = 0;

        const draw = (now) => {
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            const dpr = window.devicePixelRatio || 1;
            if (canvas.width !== Math.round(w * dpr)) {
                canvas.width = Math.round(w * dpr);
                canvas.height = Math.round(h * dpr);
            }

            if (now >= nextBurst) {
                const count = BURSTS[burst++ % BURSTS.length];
                for (let i = 0; i < count; i++) {
                    const lane = (i + 0.5) / count;
                    bolts.push({ ...makeBolt(w, h, lane), start: now + i * rand(60, 130) });
                }
                nextBurst = now + BURST_GAP;
            }
            bolts = bolts.filter((b) => now - b.start < LIFE);

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, h);
            ctx.lineJoin = "miter";
            ctx.lineCap = "butt";
            // overlapping strands add up to white-hot, as on screen
            ctx.globalCompositeOperation = "lighter";

            for (const bolt of bolts) {
                const age = now - bolt.start;
                if (age < 0) continue;
                const head = (age / TRAVEL) * (w + 8);
                // small per-frame jitter so the bolt feels electric
                const live = (p) => ({ x: p.x, y: p.y + rand(-0.35, 0.35) });
                const behindHead = (p) => p.x <= head;
                const main = bolt.main.filter(behindHead).map(live);

                // the tail fades out behind the head, like a speed trail
                const trail = (rgb) => {
                    const fade = ctx.createLinearGradient(head - w * 1.1, 0, head, 0);
                    fade.addColorStop(0, `rgba(${rgb},0)`);
                    fade.addColorStop(1, `rgba(${rgb},1)`);
                    return fade;
                };
                ctx.globalAlpha = Math.min(1, (LIFE - age) / 260);

                // Each wider layer stops further back, so the front tapers to a needle point
                const upTo = (gap) => main.filter((p) => p.x <= head - w * gap);
                stroke(ctx, upTo(0.3), trail("255,80,0"), 1.8, 4);
                stroke(ctx, upTo(0.14), trail("255,150,40"), 0.9, 2);
                stroke(ctx, upTo(0.05), trail("255,240,205"), 0.45, 1);
                stroke(ctx, main, trail("255,200,120"), 0.2, 0);
                for (const fork of bolt.forks) {
                    stroke(ctx, fork.filter(behindHead).map(live), trail("255,175,90"), 0.25, 1);
                }
            }
            frame = requestAnimationFrame(draw);
        };

        const start = () => {
            if (frame) return;
            burst = 0;
            nextBurst = 0;
            frame = requestAnimationFrame(draw);
        };
        const stop = () => {
            cancelAnimationFrame(frame);
            frame = 0;
            bolts = [];
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        };

        const events = { mouseenter: start, mouseleave: stop, focus: start, blur: stop };
        Object.entries(events).forEach(([name, fn]) => host.addEventListener(name, fn));
        return () => {
            stop();
            Object.entries(events).forEach(([name, fn]) => host.removeEventListener(name, fn));
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full rounded-[inherit] pointer-events-none" />;
}
