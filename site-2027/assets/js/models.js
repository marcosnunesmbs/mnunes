import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const TAU = Math.PI * 2;
const ink = 0x151b35;
const ivory = 0xfaf6ee;
const gold = 0xff983e;
const mint = 0xff6737;
const sky = 0x5b5f66;
const purple = 0x414247;
const coral = 0xcc461d;
const paints = new Map();

function paint(color) {
    if (typeof color !== 'number') return color;
    if (!paints.has(color)) {
        const material = new THREE.Color(color);
        const accent = [gold, mint, coral].includes(color);
        if (!accent) {
            const {l} = material.getHSL({});
            material.setHSL(.61, .06, Math.max(.026, l * .85));
        }
        paints.set(color, new THREE.MeshStandardMaterial({
            color: material, metalness: accent ? .56 : .72, roughness: .28
        }));
    }
    return paints.get(color);
}

function add(parent, object, x = 0, y = 0, z = 0) {
    object.position.set(x, y, z);
    parent.add(object);
    return object;
}

function group(parent, ...position) {
    return add(parent, new THREE.Group(), ...position);
}

function mesh(parent, geometry, color, ...position) {
    return add(parent, new THREE.Mesh(geometry, paint(color)), ...position);
}

function box(parent, color, w, h, d, x, y, z, bevel = .06) {
    return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, bevel), color, x, y, z);
}

function ball(parent, color, radius, ...position) {
    return mesh(parent, new THREE.SphereGeometry(radius, 32, 20), color, ...position);
}

function disc(parent, color, radius, height, ...position) {
    return mesh(parent, new THREE.CylinderGeometry(radius, radius, height, 64), color, ...position);
}

function ring(parent, color, radius, thickness, ...position) {
    return mesh(parent, new THREE.TorusGeometry(radius, thickness, 10, 80), color, ...position);
}

function stroke(parent, color, radius, points) {
    const curve = new THREE.CatmullRomCurve3(points.map(coords => new THREE.Vector3(...coords)));
    return mesh(parent, new THREE.TubeGeometry(curve, 36, radius, 10), color);
}

function sparkle(parent, x, y, z, size, color = gold) {
    const star = group(parent, x, y, z);
    for (let i = 0; i < 4; i++) {
        const arm = group(star);
        arm.rotation.z = i * TAU / 4;
        mesh(arm, new THREE.ConeGeometry(size * .27, size, 6), color, 0, size / 2, 0);
    }
    return star;
}

function study(root) {
    const books = group(root, -.32, -1.05);
    books.rotation.x = .26;
    const volumes = [purple, 0xba8aff, 0x5432ce].map((color, index) => {
        const volume = group(books, 0, index * .46);
        volume.rotation.y = [-.32, .09, -.18][index];
        box(volume, ivory, 2.43, .32, 1.65, .04, 0, 0);
        for (const side of [-1, 1]) box(volume, color, 2.65, .08, 1.8, 0, side * .19, 0);
        box(volume, color, .25, .45, 1.8, -1.21, 0, 0, .12);
        box(volume, index === 1 ? coral : gold, .24, .04, .5, .6 - index * .4, .04, .84);
        return volume;
    });

    const cap = group(root, -.65, 1.04);
    cap.rotation.set(.35, -.48, -.12);
    disc(cap, 0x332694, .66, .51, 0, -.25, 0);
    box(cap, 0x292061, 2, .13, 2, 0, .07, 0);
    ball(cap, gold, .1, 0, .16, 0);
    stroke(cap, gold, .033, [[0,.18,0],[.65,.17,.32],[1.05,.1,.47],[1.09,-.44,.5]]);
    mesh(cap, new THREE.CylinderGeometry(.046, .12, .34), gold, 1.09, -.58, .5);

    const plan = group(root, 1.42, .26, .64);
    plan.rotation.set(.04, -.24, -.17);
    box(plan, 0x9679ff, 1.28, 1.76, .18, 0, 0, 0, .09);
    box(plan, ivory, 1.14, 1.62, .08, 0, 0, .11);
    box(plan, gold, .57, .21, .11, 0, .77, .18);
    const checks = [.39, 0, -.39].map(y => {
        box(plan, 0x8373ba, .51, .065, .04, .17, y, .17);
        const tick = group(plan, -.32, y, .2);
        stroke(tick, 0x009571, .042, [[-.11,0,0],[-.04,-.075,0],[.11,.1,0]]);
        return tick;
    });
    sparkle(root, 1.67, 1.52, 0, .23);
    sparkle(root, -2.08, .32, .2, .19);
    return (time, scroll) => {
        cap.position.y = 1.03 + .09 * Math.sin(time * 1.5) + scroll * .18;
        cap.rotation.y = -.48 + scroll * .6;
        volumes.forEach((volume, i) => volume.position.y = i * (.46 + .14 * Math.abs(scroll)));
        checks.forEach((tick, i) => tick.scale.setScalar(1 + .19 * Math.sin(time * 3 - i)));
        plan.position.y = .26 - scroll * .29;
    };
}

function operator(root) {
    const terminal = group(root);
    terminal.rotation.set(.12, -.32, -.04);
    box(terminal, 0x167660, 3.44, 2.4, .41, 0, 0, 0, .2);
    box(terminal, ink, 3.28, 2.23, .18, 0, 0, .19, .09);
    box(terminal, 0x072428, 3.04, 1.65, .06, 0, -.15, .29);
    [coral, gold, mint].forEach((color, i) => ball(terminal, color, .066, -1.32 + i * .22, .87, .3));
    const neon = new THREE.MeshStandardMaterial({color: mint, emissive: 0xac3108});
    for (const sign of [-1, 1]) {
        box(terminal, neon, .63, .15, .13, -.85, -.12 + sign * .19, .38).rotation.z = sign * -.68;
    }
    const caret = box(terminal, neon, .52, .13, .11, -.13, -.48, .38);
    const lines = [.75, .49, .64].map((width, i) =>
        box(terminal, i === 1 ? mint : 0x288b87, width, .08, .05, .85, .14 - i * .25, .35));
    const orbit = group(root);
    orbit.rotation.set(1.22, .06, .35);
    ring(orbit, mint, 2.36, .019);
    const agents = [0, 1, 2].map(i => {
        const bot = group(root);
        box(bot, i === 0 ? mint : 0xc5fff6, .81, .67, .6, 0, 0, 0, .21);
        box(bot, ink, .65, .38, .18, 0, 0, .25, .09);
        for (const side of [-1, 1]) ball(bot, neon, .067, .15 * side, 0, .34);
        return bot;
    });
    return (time, scroll) => {
        caret.visible = Math.cos(time * 4) > -.4;
        lines.forEach((line, i) => line.scale.x = .76 + .24 * Math.cos(time * 2 + i));
        agents.forEach((bot, i) => {
            const a = .24 + i * TAU / 3 + .18 * Math.sin(time * .75) + scroll * .95;
            bot.position.set(2.36 * Math.cos(a), 2.36 * Math.sin(a), 0).applyEuler(orbit.rotation);
            bot.rotation.y = -.25 * Math.cos(a);
        });
    };
}

function cabinet(root) {
    root.rotation.set(.21, -.23, 0);
    const base = group(root, 0, -.93);
    box(base, 0x008764, 5.1, .25, 2.16, 0, -.17, 0, .1);
    box(base, ivory, 4.96, .15, 1.94, 0, .03, 0);
    const towers = [-1, 1].map(side => {
        const tower = group(base, side * .32, .1, -.43);
        box(tower, ivory, .51, 2.6, .66, 0, 1.3, 0);
        box(tower, 0x22618c, .38, 2.46, .05, 0, 1.3, .33);
        for (let j = 1; j < 12; j++) box(tower, 0x87cef4, .4, .036, .04, 0, j * .21, .36);
        return tower;
    });
    box(base, ivory, .48, .47, .43, 0, 1, -.43);
    for (const side of [-1, 1]) {
        const dome = mesh(base, new THREE.SphereGeometry(.72, 48, 24, 0, TAU, 0, Math.PI / 2),
            ivory, side * 1.4, side === 1 ? .67 : .11, .14);
        dome.scale.y = .74;
        if (side === 1) {
            dome.rotation.x = Math.PI;
            disc(base, 0xe0ecf9, .72, .036, 1.4, .67, .14);
        }
    }
    box(base, ivory, 1.1, .12, 1.1, 0, 0, 1.19).rotation.x = .33;
    const flag = group(base, -1.98, .1, .12);
    disc(flag, gold, .026, 1.7, 0, .85, 0);
    box(flag, 0x009555, .94, .6, .055, .48, 1.38, 0);
    box(flag, gold, .35, .35, .04, .48, 1.38, .04).rotation.z = Math.PI / 4;
    ball(flag, 0x1655ba, .135, .48, 1.38, .06);
    sparkle(root, 1.74, .98, 0, .25);
    sparkle(root, 1.25, 1.38, 0, .12);
    return (time, scroll) => {
        flag.rotation.y = Math.sin(time * 1.7) * .25;
        towers.forEach((tower, i) => tower.scale.y = 1 - Math.max(0, -scroll) * (.45 + i * .18));
    };
}

function price(root) {
    root.rotation.x = .15;
    const coin = group(root, -.95, .12, .73);
    coin.rotation.z = -.24;
    disc(coin, gold, 1.23, .34).rotation.x = Math.PI / 2;
    ring(coin, 0xffdf79, 1.08, .054, 0, 0, .19);
    for (let i = 0; i < 56; i++) {
        const angle = i * TAU / 56;
        box(coin, 0xffcf58, .06, .064, .28, 1.22 * Math.sin(angle), 1.22 * Math.cos(angle), 0).rotation.z = -angle;
    }
    const emblem = 0xffedaa;
    for (const side of [-1, 1]) box(coin, emblem, .105, 1.65, .065, side * .15, 0, .2);
    box(coin, emblem, .18, 1.31, .15, -.28, 0, .26);
    for (const y of [-.57, 0, .57]) box(coin, emblem, .62, .17, .15, -.15, y, .26);
    for (const y of [-.285, .285]) {
        mesh(coin, new THREE.TorusGeometry(.285, .09, 12, 32, Math.PI), emblem, .13, y, .26).rotation.z = -Math.PI / 2;
    }
    const bars = [.85, 1.53, 1.23, 2.29].map((height, i) => {
        const bar = group(root, .08 + i * .6, -1.26, -.23);
        box(bar, i === 3 ? 0xb8fd59 : 0x17cb84, .49, height, .68, 0, height / 2, 0, .085);
        return bar;
    });
    const arrow = group(root);
    stroke(arrow, mint, .067, [[-.54,.47,0],[.6,1,0],[1.06,.82,0],[2,1.52,0]]);
    mesh(arrow, new THREE.ConeGeometry(.2,.46,16), mint, 2, 1.52, 0).rotation.z = -.95;
    return (time, scroll) => {
        coin.rotation.y = -.49 + scroll * 1.14 + .12 * Math.sin(time);
        bars.forEach((bar, i) => bar.scale.y = .96 + .08 * Math.sin(time * 1.9 + i) + scroll * .24);
        arrow.position.y = .12 * Math.sin(time * 1.9);
    };
}

function telegram(root) {
    const chat = group(root, -.38, .14);
    chat.rotation.set(.1, -.28, -.09);
    box(chat, 0x2089ec, 3.2, 2.15, .59, 0, 0, 0, .29);
    box(chat, 0x2089ec, .77, .77, .38, -.87, -.97, 0).rotation.z = .73;
    const dots = [-1,0,1].map(i => ball(chat, ivory, .16, i * .56 - .24, .07, .31));
    const plane = group(root);
    const tip = [1.42, 1, 0];
    const folds = [[-1.58,.08,0],[-.59,-.34,.18],[-.49,-1,-.24],[-.16,-.57,.1],[.61,-1.13,0]];
    const colors = [0xffffff, 0x95c4ef, 0x60a2ee, 0xd9f5ff];
    colors.forEach((color, i) => {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute([...tip, ...folds[i], ...folds[i+1]], 3));
        geometry.computeVertexNormals();
        const paper = paint(color).clone();
        paper.side = THREE.DoubleSide;
        mesh(plane, geometry, paper);
    });
    sparkle(root, -2.27, .67, 0, .26);
    sparkle(root, 1.01, 1.46, 0, .21);
    return (time, scroll) => {
        plane.position.set(1.17 + scroll * .47, -.31 + .12 * Math.sin(time * 1.6) + scroll * .6, 1);
        plane.rotation.set(.12, -.24, .08 + scroll * .24);
        dots.forEach((dot, i) => dot.position.y = .08 + .14 * Math.sin(3 * time - i));
    };
}

function lotus(root) {
    root.rotation.x = .36;
    const petals = [];
    for (let row = 0; row < 3; row++) {
        const count = 10 - row * 2;
        for (let i = 0; i < count; i++) {
            const axis = group(root, 0, -.56 + row * .07);
            axis.rotation.y = TAU * i / count + row * .41;
            const petal = group(axis);
            const shape = new THREE.SphereGeometry(1, 36, 32);
            const vertices = shape.attributes.position;
            for (let j = 0; j < vertices.count; j++) {
                const y = vertices.getY(j);
                const x = vertices.getX(j);
                vertices.setXYZ(j, x * .67 * (1 - .54 * y), (1 + y) * (1.08 - .12 * row),
                    vertices.getZ(j) * .19 - .43 * y * y - .21 * x * x);
            }
            shape.computeVertexNormals();
            mesh(petal, shape, [0xde498b,0xff86a6,0xffb8c6][row]);
            petals.push({petal, row});
        }
    }
    ball(root, gold, .48, 0, .32, 0);
    const ripples = [1.6, 2.2, 2.64].map(radius => {
        const ripple = ring(root, 0xfda28b, radius, .018, 0, -.71);
        ripple.rotation.x = Math.PI / 2;
        return ripple;
    });
    return (time, scroll) => {
        petals.forEach(({petal, row}) => petal.rotation.x = 1.43 - row * .42 + .06 * Math.sin(time) + scroll * .35);
        ripples.forEach((ripple, i) => ripple.scale.setScalar(.96 + .06 * Math.cos(time * 1.6 - i)));
    };
}

function chip(root) {
    root.rotation.set(.56, -.35, -.16);
    box(root, ink, 2.44, 2.44, .56, 0, 0, 0, .21);
    box(root, purple, 2.08, 2.08, .17, 0, 0, .31, .08);
    box(root, 0x37206d, 1.88, 1.88, .19, 0, 0, .35);
    for (let i = 0; i < 4; i++) {
        const edge = group(root);
        edge.rotation.z = TAU * i / 4;
        for (let j = -2; j <= 2; j++) box(edge, gold, .15, .46, .14, j * .41, 1.39, 0);
    }
    for (const side of [-1,1]) box(root, ivory, .18, 1.17, .12, -.24 + side * .22, 0, .5).rotation.z = side * .39;
    box(root, ivory, .56, .16, .12, -.24, -.15, .5);
    box(root, ivory, .19, 1.12, .12, .53, 0, .5);
}

function server(root) {
    root.rotation.set(.35, -.48, 0);
    const units = [-1,0,1].map(i => {
        const unit = group(root, 0, i * .92);
        box(unit, ink, 2.95, .77, 1.92, 0, 0, 0, .16);
        box(unit, 0x353d64, 2.77, .6, .16, 0, 0, .93);
        for (let j = 0; j < 5; j++) box(unit, 0x0c1225, .1, .34, .07, -1.06 + j * .2, 0, 1.03);
        ball(unit, mint, .098, .99, 0, 1.04);
        ball(unit, sky, .098, .66, 0, 1.04);
        return unit;
    });
    return (time, scroll) => units.forEach((unit,i) => unit.position.y = (i-1) * (1 + .19 * scroll + .07 * Math.sin(time)));
}

function browser(root) {
    root.rotation.set(.19, -.44, -.06);
    box(root, coral, 3.24, 2.62, .45, 0, 0, 0, .2);
    box(root, ivory, 2.96, 1.9, .16, 0, -.21, .22);
    [ivory, gold, mint].forEach((color, i) => ball(root, color, .078, -1.24 + i * .26, 1, .24));
    for (const side of [-1,1]) {
        for (const dir of [-1,1]) {
            box(root, ink, .68, .15, .14, side * .8, -.21 + dir * .21, .36).rotation.z = -side * dir * .69;
        }
    }
    box(root, coral, .17, 1.38, .14, 0, -.21, .36).rotation.z = -.35;
}

function cloud(root) {
    const puff = group(root, 0, .24);
    ball(puff, sky, 1.02, -.03, .17, 0);
    ball(puff, sky, .69, -1, -.19, 0);
    ball(puff, sky, .77, .91, -.13, 0);
    box(puff, sky, 2.41, 1.32, 1.28, 0, -.24, 0, .63);
    const arrow = group(root, 0, -.53, .98);
    box(arrow, ivory, .26, 1.53, .18, 0, 0, 0);
    for (const side of [-1,1]) box(arrow, ivory, .26, .98, .18, side * .29, .51, 0).rotation.z = side * .79;
    return time => arrow.position.y = -.5 + .16 * Math.sin(time * 2);
}

function database(root) {
    root.rotation.set(.32, 0, -.12);
    for (const i of [-1, 0, 1]) {
        disc(root, 0x1cac87, 1.28, .76, 0, i * .91);
        disc(root, 0x6af8cb, 1.29, .075, 0, .38 + i * .91);
        ball(root, ivory, .092, .48, i * .91, 1.19);
        ball(root, gold, .092, .81, i * .91, 1);
    }
}

export const models = { study, operator, cabinet, price, telegram, lotus, chip, server, browser, cloud, database };
