import { createFeedback, createProgram, createTexture, openGL, upload } from './gl';

// Turns flat shapes into glossy gel, then datamoshes the result.
//
// `goo` is a canvas with the slime as plain coloured shapes. `content` is an optional
// canvas behind it, which the gel bends like a lens. Datamoshing means some blocks stop
// being updated and instead drag last frame's pixels along with a motion that isn't theirs.
//
// Every caller shares one WebGL context, because browsers allow only a few. Without WebGL,
// and until the shaders have compiled, the same shapes are drawn flat.
const MOSH = `
uniform sampler2D goo;
uniform sampler2D content;
uniform sampler2D previous;
uniform vec2 size;
uniform float time;
uniform float mosh;
uniform float hasContent;
uniform float unit;

const vec2 LIGHT = vec2(-.55, .83);

vec4 fresh() {
    vec2 px = unit / size;
    float centre = texture2D(goo, uv).a;
    float near = 0.;
    float height = centre;
    vec2 slope = vec2(0.);
    for (int i = 0; i < 8; i++) {
        float a = float(i) * .7854;
        vec2 d = vec2(cos(a), sin(a));
        float inner = texture2D(goo, uv + d * px * 2.2).a;
        float outer = texture2D(goo, uv + d * px * 6.).a;
        near = max(near, inner);
        height += inner + outer;
        slope -= d * (inner * .6 + outer);
    }
    height /= 17.;
    slope /= 4.;

    vec4 back = hasContent > .5 ? texture2D(content, uv) : vec4(0.);
    if (near < .02) return back;

    // Behind the gel everything bends and takes its colour
    vec3 paint = texture2D(goo, uv).rgb / max(centre, .01);
    float lit = dot(slope, LIGHT);
    float rim = 1. - smoothstep(.55, 1., height);
    vec3 film = .5 + .5 * cos(6.283 * (height * 1.4 + uv.x * 2.5 + uv.y * 3. - time * .12 + vec3(0., .33, .67)));
    vec3 gel = mix(paint * .5, paint * 1.12, smoothstep(-.7, .35, lit));
    gel = mix(gel, film, .34 * rim);
    gel += paint * .35 * smoothstep(.2, .75, -lit) * smoothstep(.45, .8, height);
    vec4 seen = hasContent > .5 ? texture2D(content, uv - slope * px * 9.) : vec4(0.);
    gel = mix(gel, seen.rgb * paint * 1.6, .3 * seen.a);
    float gloss = smoothstep(.34, .5, lit) * smoothstep(.42, .58, height);
    float glint = smoothstep(.62, .8, lit) * smoothstep(.3, .5, height);
    gel = mix(gel, vec3(1.), min(1., gloss * .55 + glint * .6));

    // A thin ink line around it
    vec4 ink = vec4(.02, .015, .04, 1.) * near;
    vec4 under = mix(back, ink, near * .92);
    return vec4(mix(under.rgb, gel, centre), max(under.a, centre));
}

void main() {
    vec4 now = fresh();
    float cell = 13. * unit;
    vec2 block = floor(uv * size / cell);
    float beat = floor(time * 3.);
    float luck = random(block + beat * 7.);
    float column = random(vec2(floor(block.x / 2.), beat));

    // Mostly down, sometimes sideways, in whole pixels like a video codec would
    vec2 motion = vec2((luck - .5) * 9., -1.5 - column * 11.) * unit * (.45 + mosh);
    if (luck > .86) motion = vec2((column - .5) * 46., 0.) * unit * mosh;
    vec4 old = texture2D(previous, uv - floor(motion + .5) / size);

    // Compression error: channels swap places, so green slime rots into pink and blue
    float rot = random(block * 1.7 + beat);
    if (rot > .8) old.rgb = mix(old.rgb, old.gbr, .55);
    else if (rot < .14) old.rgb = mix(old.rgb, old.brg, .5);

    float keep = step(1. - mosh, random(block * 1.3 + beat * 3.));
    gl_FragColor = mix(now, old * .985, keep);
}`;

const COPY = `
uniform sampler2D image;
void main() { gl_FragColor = texture2D(image, uv); }`;

let shared = null; // null: not tried yet, false: unavailable

const isReady = () => {
    try {
        return Boolean(shared) && shared.runMosh.isReady() && shared.runCopy.isReady();
    } catch {
        shared = false;
        return false;
    }
};

const open = () => {
    if (shared !== null) return shared;
    const canvas = document.createElement('canvas');
    try {
        const gl = openGL(canvas, { alpha: true });
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        shared = { canvas, gl, runMosh: createProgram(gl, MOSH), runCopy: createProgram(gl, COPY) };
        canvas.addEventListener('webglcontextlost', () => {
            shared = false;
        });
    } catch {
        shared = false;
    }
    return shared;
};

//   unit   how many drawn pixels make one design pixel; scales edges and blocks
export const createGel = (width, height, { unit = 1 } = {}) => {
    const room = open();
    let parts = null;
    let time = 0;

    if (room) {
        const { gl } = room;
        parts = { goo: createTexture(gl, gl.LINEAR), content: createTexture(gl, gl.LINEAR), feedback: createFeedback(gl) };
        parts.feedback.resize(width, height);
    }

    return {
        // mosh: 0 is clean, 1 is nothing but leftovers
        render(ctx, { goo, content, mosh }) {
            time += 1 / 12;
            ctx.clearRect(0, 0, width, height);
            if (!parts || !isReady()) {
                if (content) ctx.drawImage(content, 0, 0);
                if (goo) ctx.drawImage(goo, 0, 0);
                return;
            }
            const { canvas, gl, runMosh, runCopy } = room;
            if (canvas.width < width) canvas.width = width;
            if (canvas.height < height) canvas.height = height;
            upload(gl, parts.goo, goo);
            if (content) upload(gl, parts.content, content);
            const { last, next } = parts.feedback;
            gl.disable(gl.SCISSOR_TEST);
            runMosh(next.buffer, width, height, {
                goo: { unit: 0, texture: parts.goo },
                content: { unit: 1, texture: parts.content },
                previous: { unit: 2, texture: last.texture },
                size: [width, height],
                hasContent: content ? 1 : 0,
                time,
                mosh,
                unit,
            });
            runCopy(null, width, height, { image: { unit: 0, texture: next.texture } });
            parts.feedback.swap();
            ctx.drawImage(canvas, 0, canvas.height - height, width, height, 0, 0, width, height);
        },
        destroy() {
            if (!shared || !parts) return;
            const { gl } = room;
            gl.deleteTexture(parts.goo);
            gl.deleteTexture(parts.content);
            parts.feedback.destroy();
            parts = null;
        },
    };
};
