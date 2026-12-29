import { createProgram, createTexture, openGL, upload } from '../../lib/gl';

// The smooth, glossy half of the background: aurora, a glass planet, light trails and
// bubbles, with the pixel city standing in the middle of it. `city` is drawn by city.js on
// a transparent canvas and bends inside the bubbles.
const AERO = `
uniform sampler2D city;
uniform vec2 size;
uniform float time;
uniform float chaos;
uniform vec2 pointer;
uniform float horizon;

const vec3 ACID = vec3(.69, .824, .153);
const vec3 TEAL = vec3(.3, .82, .85);
const vec3 PINK = vec3(1., .14, .85);
const vec3 LIME = vec3(.26, .92, .43);

float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(random(i), random(i + vec2(1., 0.)), f.x), mix(random(i + vec2(0., 1.)), random(i + 1.), f.x), f.y);
}

vec3 hue(float i) { return i < .5 ? LIME : i < 1.5 ? TEAL : i < 2.5 ? PINK : ACID; }

// Orbit ring around the planet; side picks the half in front or behind
float ring(vec2 q, float side) {
    q = mat2(.94, .34, -.34, .94) * q;
    float d = length(q * vec2(1., 3.6));
    float width = .075 + .05 * clamp(q.x / 1.6, -1., 1.); // Thick on one side, thin on the other
    float band = smoothstep(width, width * .4, abs(d - 1.62));
    return band * step(0., q.y * side);
}

vec3 sky(vec2 at, float aspect) {
    vec2 p = vec2(at.x * aspect, at.y);
    float t = clamp((at.y - horizon) / (1. - horizon), 0., 1.);
    vec3 c = mix(vec3(.05, .38, .33), vec3(.02, .12, .2), smoothstep(0., .4, t));
    c = mix(c, vec3(.012, .012, .05), smoothstep(.3, 1., t));
    c += ACID * .55 * exp(-t * 6.) + TEAL * .12 * exp(-t * 2.5);

    // Sparkles
    vec2 cell = floor(p * 11.);
    vec2 in_cell = fract(p * 11.) - .5;
    float star = random(cell + 3.);
    if (star > .86) {
        float twinkle = .5 + .5 * sin(time * 3. + star * 90.);
        c += vec3(.9, 1., .95) * twinkle * t * smoothstep(.012, 0., abs(in_cell.x * in_cell.y)) * smoothstep(.45, .0, length(in_cell));
    }

    // Aurora: a sharp lower edge that fades upwards
    for (float i = 0.; i < 4.; i++) {
        float y = .3 + i * .13 + .09 * sin(p.x * (1.3 + i * .5) + time * .35 + i * 2.1) + .035 * sin(p.x * 5. - time * .8 + i);
        float d = t - y;
        float curtain = .45 + .55 * noise(vec2(p.x * 16. + i * 9., time * .7));
        c += hue(i) * smoothstep(-.012, .012, d) * exp(-max(d, 0.) * 7.) * curtain * (.75 + chaos * .7);
        c += hue(i) * .7 * exp(-abs(d) * 90.);
    }

    // The planet
    vec2 q = (p - vec2(aspect * .665, .76)) / .135;
    float r = length(q);
    c += ACID * .35 * exp(-max(r - 1., 0.) * 2.4);
    c = mix(c, mix(PINK, vec3(1.), .25), ring(q, 1.) * .95);
    if (r < 1.) {
        float z = sqrt(1. - r * r);
        vec2 map = vec2(atan(q.x, z) + time * .5, asin(clamp(q.y, -1., 1.)));
        vec3 ball = mix(vec3(.02, .3, .3), ACID, smoothstep(-.9, .5, q.y * -.6 + z * .9 - .3));
        float swirl = noise(map * vec2(1.6, 4.) + noise(map * 3. + time * .2) * 1.5);
        ball = mix(ball, TEAL, smoothstep(.45, .75, swirl) * .75);
        ball = mix(ball, PINK, smoothstep(.72, .9, swirl) * .8);
        vec2 lines = abs(fract(map * vec2(2.55, 2.55)) - .5);
        ball += vec3(.7, 1., .8) * .35 * smoothstep(.46, .5, max(lines.x, lines.y));
        ball += ACID * .6 * smoothstep(.0, -1., q.y) * z;
        float shine = smoothstep(1., .94, length((q - vec2(0., .46)) / vec2(.74, .44)));
        ball = mix(ball, vec3(1.), shine * (.18 + .6 * smoothstep(.1, .9, q.y)));
        ball = mix(ball, vec3(.85, 1., .8), pow(1. - z, 3.) * .8);
        c = mix(c, ball, smoothstep(1., .985, r));
    }
    return mix(c, mix(PINK, vec3(1.), .25), ring(q, -1.) * .95);
}

void main() {
    float aspect = size.x / size.y;
    vec2 at = uv;

    // Datamoshing: whole blocks of the picture end up somewhere else
    vec2 block = floor(uv * size / (size.y / 26.));
    float beat = floor(time * 7.);
    float luck = random(block + beat * 3.);
    float row = random(vec2(block.y, beat));
    if (luck < chaos * .4) at += (vec2(random(block + 1.), random(block + 2.)) - .5) * vec2(.22, .1);
    if (row < chaos * .22) at.x += (row / .22 - .5) * .16;

    // Glass bubbles float up and bend what is behind them
    vec2 bend = vec2(0.);
    vec3 glass = vec3(0.);
    float cover = 0.;
    for (float i = 0.; i < 11.; i++) {
        float a = random(vec2(i, 1.)), b = random(vec2(i, 2.));
        float radius = .018 + .075 * b * b;
        vec2 centre = vec2(a * aspect + .05 * sin(time * (.4 + b) + i), fract(b * 7. + time * (.022 + .035 * a)) * 1.35 - .17);
        centre += (pointer - .5) * radius * .9;
        vec2 q = (at * vec2(aspect, 1.) - centre) / radius;
        q *= vec2(1. + .05 * sin(time * 3. + i), 1. - .05 * sin(time * 3. + i));
        float r = length(q);
        if (r < 1.) {
            float rim = pow(r, 5.);
            bend -= q * radius * (.35 + rim * 1.1) / vec2(aspect, 1.);
            vec3 film = .5 + .5 * cos(6.283 * (q.y * .5 + q.x * .25 + r * .6 + a * 5. + vec3(0., .33, .67)));
            glass += film * rim * .85 + vec3(1.) * smoothstep(.93, .99, r) * .35;
            glass += vec3(1.) * smoothstep(.2, .1, length((q - vec2(-.4, .5)) * vec2(.8, 1.2)));
            glass += vec3(.8, 1., .9) * .35 * smoothstep(.12, .05, abs(length(q) - .78)) * smoothstep(.2, .8, dot(q, vec2(.55, -.75)));
            cover = 1.;
        }
    }
    at += bend;

    vec3 c = sky(at, aspect);
    vec2 slip = vec2((.4 + chaos * chaos * 9.) / size.x, 0.);
    vec4 r = texture2D(city, at + slip), g = texture2D(city, at), b = texture2D(city, at - slip);
    c = mix(c, vec3(r.r, g.g, b.b), max(g.a, max(r.a, b.a)));

    // Long exposure traffic between the buildings
    for (float i = 0.; i < 5.; i++) {
        float x = at.x * aspect;
        float y = horizon + .035 + i * .045 + .05 * sin(x * (1.1 + i * .35) + i * 1.7) * (.3 + i * .18);
        float d = abs(at.y - y);
        float pulse = fract(x * .32 - time * (.35 + i * .13) * (mod(i, 2.) < .5 ? 1. : -1.) + i * .37);
        pulse = mod(i, 2.) < .5 ? pulse : 1. - pulse;
        float glow = smoothstep(.0035, .0, d) + .0022 / (d + .004);
        c += hue(mod(i, 4.)) * glow * pow(pulse, 5.) * 1.5;
    }
    c += glass * .8;
    gl_FragColor = vec4(c, 1.);
}`;

// Throws if WebGL is unavailable. `isReady` throws if the shader does not compile.
export const createAero = (canvas, width, height, { horizon, onLost }) => {
    canvas.width = width;
    canvas.height = height;
    const gl = openGL(canvas);
    const run = createProgram(gl, AERO);
    const texture = createTexture(gl);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    canvas.addEventListener('webglcontextlost', onLost, { once: true });

    return {
        isReady: run.isReady,
        draw(city, time, chaos, pointer) {
            upload(gl, texture, city);
            run(null, width, height, { city: { unit: 0, texture }, size: [width, height], time, chaos, pointer, horizon });
        },
        destroy() {
            canvas.removeEventListener('webglcontextlost', onLost);
            gl.deleteTexture(texture);
            run.destroy();
        },
    };
};
