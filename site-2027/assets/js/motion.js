import { initChapters } from './chapters.js';

﻿export function initMotion() {
    const stage = document.querySelector('.stage');
    const timeline = document.querySelector('.timeline');
    const canvas = stage.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    initChapters(reduce);
    const root = document.documentElement;
    let width, height, frame, last = 0, phase = 0;
    let pointer = 0, tilt = 0, visible = true;
    const sparks = Array.from({length: 220}, () => [Math.random(), Math.random(), Math.random()]);

    function resize() {
        width = stage.clientWidth;
        height = stage.clientHeight;
        const ratio = Math.min(devicePixelRatio, 2);
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio,0,0,ratio,0,0);
        update();
    }

    function draw() {
        const small = width < 768;
        const base = small ? Math.min(width * .79,380) : height * .83;
        const amplitude = small ? Math.min(width,480) * .12 : height * .155;
        const start = small ? 0 : .29;
        const fade = ctx.createLinearGradient(width * start,0,width,0);
        fade.addColorStop(0,small ? '#ff491d' : 'transparent');
        fade.addColorStop(.31,'#ff3709');
        fade.addColorStop(.66,'#ff6126');
        fade.addColorStop(1,'#ff3600');
        ctx.clearRect(0,0,width,height);
        ctx.strokeStyle = fade;
        tilt += (pointer - tilt) * .045;
        const t = phase + (reduce.matches ? 0 : scrollY / height * 2);
        for (let i=0; i<62; i++) {
            const k = i/62;
            ctx.beginPath();
            ctx.globalAlpha = i%12 === 0 ? .85 : .11 + .19*k;
            ctx.lineWidth = i%12 === 0 ? 1.3 : .65;
            for (let j=0; j<=155; j++) {
                const u = j/155;
                const y = .54*Math.sin(u*10 + k*2.7 + t) +
                    .39*Math.cos(u*7 - k*2 - t*.7) +
                    (k-.5)*.58 - 2.4*Math.pow(u,8) + tilt*.23;
                ctx.lineTo(width*(start + u*(1-start)),base + amplitude*y);
            }
            ctx.stroke();
        }
        ctx.fillStyle = '#ff652e';
        for (const [x,y,z] of sparks) {
            if (!small && x<.39) continue;
            ctx.globalAlpha = (.5+.45*Math.sin(t*3+x*60))*z;
            const top = small ? 420 : height;
            const py = ((y - phase*.05*z)%1+1)%1;
            ctx.fillRect(width*x,top*py,1.9*z,2.3*z);
        }
        ctx.globalAlpha = 1;
    }

    function tick(now) {
        if (now-last >= 32) {
            phase += Math.min(50,now-last)*.00048;
            last = now;
            draw();
        }
        frame = requestAnimationFrame(tick);
    }
    function play() {
        cancelAnimationFrame(frame);
        if (reduce.matches) { phase = tilt = pointer = 0; draw(); }
        else if (visible) frame = requestAnimationFrame(tick);
    }
    function update() {
        root.style.setProperty('--read',scrollY / Math.max(1,root.scrollHeight-innerHeight));
        stage.style.setProperty('--offset', (reduce.matches ? 0 : Math.min(height,scrollY)*.14)+'px');
        if (timeline) {
            const box = timeline.getBoundingClientRect();
            const progress = Math.min(1,Math.max(0,(innerHeight*.62-box.top)/box.height));
            timeline.style.setProperty('--progress',progress*100+'%');
        }
    }
    stage.addEventListener('pointermove',e => { if (!reduce.matches) pointer = e.clientY/height-.5; });
    addEventListener('scroll',update,{passive:true});
    new ResizeObserver(() => {resize(); play();}).observe(stage);
    new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; play();}).observe(stage);
    reduce.addEventListener('change',()=>{update(); play();});
}
