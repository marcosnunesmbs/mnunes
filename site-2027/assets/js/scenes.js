import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { models } from './models.js';

// One drawing buffer for every card, including devices with low WebGL context limits.
export function createStudio() {
    const surface = document.createElement('canvas');
    const context = surface.getContext('webgl2', { alpha: true, antialias: true });
    if (!context) return null;
    const renderer = new THREE.WebGLRenderer({ canvas: surface, context, alpha: true });
    renderer.setSize(1120, 700, false);
    const scene = new THREE.Scene();
    const room = new RoomEnvironment();
    const generator = new THREE.PMREMGenerator(renderer);
    scene.environment = generator.fromScene(room, .04).texture;
    room.dispose();
    generator.dispose();
    renderer.setScissorTest(true);
    scene.environmentIntensity = .6;
    const key = new THREE.DirectionalLight(0xfff5ee, 1.75);
    key.position.set(-4, 7, 4);
    const rim = new THREE.DirectionalLight(0xc5e8ff, 3.3);
    rim.position.set(4, 3, -4);
    scene.add(key, rim);
    const camera = new THREE.OrthographicCamera(-3.52, 3.52, 2.2, -2.2, .1, 50);
    camera.position.z = 12;
    const built = new Map();

    return function draw(canvas, name, time, progress, x, y) {
        if (!built.has(name)) {
            const pivot = new THREE.Group();
            const model = new THREE.Group();
            pivot.add(model);
            const animate = models[name](model);
            built.set(name, { pivot, animate });
        }
        const { pivot, animate } = built.get(name);
        const { width, height } = canvas;
        const view = 2.2 * width / height;
        camera.left = -view;
        camera.right = view;
        camera.updateProjectionMatrix();
        pivot.rotation.set(.07 * y + progress * .085, .12 * x + progress * .38 + .055 * Math.sin(time), 0);
        pivot.position.y = Math.sin(time * 1.5) * .055 + progress * .095;
        animate?.(time, progress);
        scene.add(pivot);
        renderer.setViewport(0, 0, width, height);
        renderer.setScissor(0, 0, width, height);
        renderer.render(scene, camera);
        scene.remove(pivot);
        const target = canvas.getContext('2d');
        target.globalCompositeOperation = 'copy';
        target.drawImage(surface, 0, surface.height - height, width, height, 0, 0, width, height);
    };
}

export function startScenes() {
    const draw = createStudio();
    if (!draw) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const visible = new Set();
    const state = new Map();
    let frame;
    let last = 0;
    function tick(now) {
        frame = requestAnimationFrame(tick);
        if (now - last < 31) return;
        last = now;
        for (const element of visible) {
            if (element.closest('.pinned') && !element.parentElement.classList.contains('selected')) continue;
            const item = state.get(element);
            const rect = element.getBoundingClientRect();
            const progress = element.travel ?? (innerHeight - rect.top - rect.bottom) / (innerHeight + rect.height);
            item.x += (item.targetX - item.x) * .12;
            item.y += (item.targetY - item.y) * .12;
            draw(item.canvas, element.dataset.scene, now / 1000, progress, item.x, item.y);
            element.classList.add('rendered');
        }
    }

    function play() {
        cancelAnimationFrame(frame);
        if (!reduce.matches && visible.size && !document.hidden) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
        }
        play();
    });
    const size = new ResizeObserver(entries => {
        for (const {target, contentRect} of entries) {
            const {canvas} = state.get(target);
            const ratio = target.closest('.skill-group') ? 1 : 1.6;
            const height = Math.min(700, Math.ceil(contentRect.height * Math.max(1.5, devicePixelRatio)));
            canvas.width = Math.round(height * ratio);
            canvas.height = height;
        }
    });

    for (const element of document.querySelectorAll('.illustration')) {
        const item = {canvas: element.querySelector('canvas'), x: 0, y: 0, targetX: 0, targetY: 0};
        state.set(element, item);
        const card = element.closest('#skills-container') || element.parentElement;
        card.addEventListener('pointermove', event => {
            if (event.pointerType === 'touch') return;
            const rect = card.getBoundingClientRect();
            item.targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
            item.targetY = (event.clientY - rect.top) / rect.height * 2 - 1;
        });
        card.addEventListener('pointerleave', () => {
            item.targetX = item.targetY = 0;
        });
        size.observe(element);
        observer.observe(element);
    }
    reduce.addEventListener('change', play);
    document.addEventListener('visibilitychange', play);
}
