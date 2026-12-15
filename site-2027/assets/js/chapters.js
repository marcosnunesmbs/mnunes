const clamp = value => Math.min(1, Math.max(0, value));
const number = index => String(index + 1).padStart(2, '0');

function ease(value) {
    const t = clamp(value);
    return t * t * (3 - 2 * t);
}

// The ribbon follows the same scroll coordinate as the model, in either direction.
function drawRibbon(canvas, position, time, direction) {
    const context = canvas.getContext('2d');
    const { width, height } = canvas;
    const mobile = width < height;
    const shift = direction * Math.cos(Math.PI * position);
    const center = .5 + shift * .29;
    const gradient = context.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, '#ff4b0b33');
    gradient.addColorStop(center, '#ff6524');
    gradient.addColorStop(1, '#ff4b0b33');
    context.clearRect(0, 0, width, height);
    context.strokeStyle = gradient;
    const phase = position * Math.PI + time * .00025;
    const amplitude = mobile ? .09 : .15;
    const baseline = mobile ? .33 : .65;
    for (let line = 0; line < 38; line++) {
        const fraction = line / 37;
        context.beginPath();
        context.lineWidth = line % 12 === 0 ? 1.6 : .8;
        context.globalAlpha = line % 12 === 0 ? .72 : .19;
        for (let step = 0; step <= 110; step++) {
            const x = step / 110;
            const distance = x - center;
            const flow = Math.sin(distance * 7 + phase + fraction * 1.8);
            const twist = Math.sin(distance * 11 - phase * .76 + fraction * 3.4);
            const rise = Math.exp(-distance * distance * 17);
            const y = baseline + amplitude * (.58 * flow + .38 * twist - rise * (fraction + .5)
                + .55 * Math.sin(x * 5 - phase) + (mobile ? 0 : 1.55 * Math.abs(distance)));
            context.lineTo(width * x, height * y);
        }
        context.stroke();
    }
}

function prepare(track) {
    const frame = track.querySelector('.frame');
    const sequence = frame.querySelector('.sequence');
    const items = [...sequence.children];
    const names = items.map(element => element.querySelector('h3').textContent);
    const skills = track.id === 'skills';
    const projects = track.id === 'projects';
    const wave = document.createElement('canvas');
    wave.className = 'chapter-wave';
    wave.setAttribute('aria-hidden', 'true');
    frame.prepend(wave);
    const rail = document.createElement('nav');
    rail.className = 'steps';
    rail.setAttribute('aria-label', frame.querySelector('h2').textContent);
    const buttons = names.map((name, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', name);
        button.innerHTML = `<span>${name}</span><i></i>`;
        rail.append(button);
        button.addEventListener('click', () => {
            const distance = track.offsetHeight - frame.offsetHeight;
            const top = scrollY + track.getBoundingClientRect().top;
            scrollTo({top: top + (i + .55) / items.length * distance, behavior: 'smooth'});
        });
        return button;
    });
    const counter = document.createElement('div');
    counter.className = 'step-count';
    counter.innerHTML = `<strong>01</strong><i></i>${number(items.length - 1)}`;
    const field = counter.querySelector('strong');
    const skip = document.createElement('a');
    skip.className = 'chapter-next';
    skip.href = projects ? '#contact' : skills ? '#projects' : '#education';
    skip.textContent = (projects ? 'Contact' : skills ? 'Projects' : 'Education') + ' ↓';
    frame.append(rail, counter, skip);
    track.style.setProperty('--steps', items.length);
    let current = -1;
    let position = 0;
    let lastPaint = 0;

    function update() {
        const rect = track.getBoundingClientRect();
        const range = rect.height - frame.offsetHeight;
        const progress = clamp(-rect.top / Math.max(1, range));
        const cursor = progress * items.length;
        const index = Math.min(items.length - 1, Math.floor(cursor));
        const fraction = cursor - index;
        position = index + ease(fraction) * (index < items.length - 1 ? 1 : .32);
        if (current !== index) {
            const previousRows = skills && current !== -1
                ? [...sequence.querySelectorAll('.skill-copy')].map(row => [row, row.getBoundingClientRect()])
                : [];
            current = index;
            field.textContent = number(index);
            items.forEach((item, i) => {
                const active = index === i;
                item.classList.toggle('selected', active);
                item.classList.toggle('collected', i < index);
                item.inert = !active && !(skills && i < index);
                buttons[i].setAttribute('aria-current', active ? 'step' : 'false');
            });
            for (const [row, before] of previousRows) {
                const after = row.getBoundingClientRect();
                if (before.height && after.height) {
                    row.animate([{translate: '0 ' + (before.top - after.top) + 'px'}, {translate: '0 0'}],
                        {duration: 440, easing: 'cubic-bezier(.2,.7,.2,1)'});
                }
            }
        }
        frame.style.setProperty('--progress', progress);
        const item = items[index];
        const exit = index < items.length - 1 ? ease((fraction - .8) / .2) : 0;
        item.style.setProperty('--opacity', 1 - exit * .29);
        item.style.setProperty('--enter', .35 * (1 - ease(fraction / .26)));
        item.style.setProperty('--exit', exit * .58);
        item.style.setProperty('--detail', ease((fraction - .035) / .22));
        item.style.setProperty('--more', ease((fraction - .18) / .23));
        item.classList.toggle('has-detail', fraction > .12);
        item.classList.toggle('has-link', fraction > .26);
        const model = item.querySelector('.illustration');
        if (model) model.travel = (fraction - .5) * 1.55;
    }

    function layout(enabled) {
        track.classList.toggle('pinned', enabled);
        current = -1;
        if (!enabled) {
            for (const item of items) {
                item.inert = false;
                item.classList.remove('selected', 'collected');
                const model = item.querySelector('.illustration');
                if (model) model.travel = undefined;
            }
            return;
        }
        wave.width = Math.round(frame.clientWidth * Math.min(1.5, devicePixelRatio));
        wave.height = Math.round(frame.clientHeight * Math.min(1.5, devicePixelRatio));
        update();
    }

    function paint(now) {
        if (now - lastPaint < 32) return;
        drawRibbon(wave, position, now, projects ? 1 : -1);
        lastPaint = now;
    }
    return {track, update, paint, layout};
}

export function initChapters(reduce) {
    const chapters = [...document.querySelectorAll('.chapter')].map(prepare);
    const visible = new Set();
    let motion;
    let loaded = false;
    let dirty = true;

    function draw(now) {
        for (const chapter of visible) {
            if (!chapter.track.classList.contains('pinned')) continue;
            if (dirty) chapter.update();
            chapter.paint(now);
        }
        dirty = false;
        motion = requestAnimationFrame(draw);
    }

    function play() {
        cancelAnimationFrame(motion);
        dirty = true;
        if (document.hidden || reduce.matches || !visible.size) return;
        if (!loaded && [...visible].some(chapter => chapter.track.querySelector('.illustration'))) {
            loaded = true;
            const script = document.createElement('script');
            script.src = './assets/js/showcase.min.js';
            document.head.append(script);
        }
        motion = requestAnimationFrame(draw);
    }

    function resize() {
        for (const chapter of chapters) {
            const minHeight = innerWidth < 375 ? 655 : 600;
            const enabled = !reduce.matches && innerHeight >= minHeight && innerWidth >= 320;
            chapter.layout(enabled);
        }
        play();
    }
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const chapter = chapters.find(item => item.track === entry.target);
            if (entry.isIntersecting) visible.add(chapter);
            else visible.delete(chapter);
        }
        play();
    }, {rootMargin: '240px 0px'});
    chapters.forEach(chapter => observer.observe(chapter.track));
    addEventListener('scroll', () => { dirty = true; }, {passive: true});
    addEventListener('resize', resize);
    document.addEventListener('visibilitychange', play);
    reduce.addEventListener('change', resize);
    resize();
}
