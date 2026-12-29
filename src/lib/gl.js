import { prefersStill } from './motion';

// Small WebGL helpers shared by everything that draws with shaders.
export const PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 uv;

float random(vec2 p) {
    p = fract(p * vec2(.1031, .1030));
    p += dot(p, p.yx + 33.33);
    return fract((p.x + p.y) * p.x * 7.);
}
`;

const VERTEX = `
attribute vec2 position;
varying vec2 uv;
void main() {
    uv = position * .5 + .5;
    gl_Position = vec4(position, 0., 1.);
}`;

const compile = (gl, type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
};

// Throws if WebGL is missing or would run in slow software mode. Shaders cover the whole
// canvas, so one triangle is all the geometry there is.
export const openGL = (canvas, { alpha = false } = {}) => {
    const gl = canvas.getContext('webgl', {
        alpha,
        antialias: false,
        depth: false,
        failIfMajorPerformanceCaveat: true,
    });
    if (!gl) throw new Error('WebGL unavailable');
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    return gl;
};

// Returns a function that runs the shader. Uniforms are given by name: a number, a list of
// numbers, or { unit, texture }.
//
// Shaders compile in the background where the browser can do that. Asking for the result
// too early freezes the page, so check `isReady()` first and draw something simpler until
// it says yes. It throws if the shader is broken. Running without checking just waits.
export const createProgram = (gl, fragment) => {
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, PRECISION + fragment));
    gl.bindAttribLocation(program, 0, 'position');
    gl.linkProgram(program);
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const canWait = parallel && !prefersStill(); // A single still frame has no second chance
    let isLinked = false;
    const places = {};
    const run = (buffer, width, height, uniforms) => {
        gl.useProgram(program);
        gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
        gl.viewport(0, 0, width, height);
        Object.entries(uniforms).forEach(([name, value]) => {
            places[name] ??= gl.getUniformLocation(program, name);
            if (Array.isArray(value)) gl[`uniform${value.length}f`](places[name], ...value);
            else if (typeof value === 'number') gl.uniform1f(places[name], value);
            else {
                gl.activeTexture(gl.TEXTURE0 + value.unit);
                gl.bindTexture(gl.TEXTURE_2D, value.texture);
                gl.uniform1i(places[name], value.unit);
            }
        });
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    run.isReady = () => {
        if (isLinked) return true;
        if (canWait && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) return false;
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Shader failed');
        isLinked = true;
        return true;
    };
    run.destroy = () => gl.deleteProgram(program);
    return run;
};

export const createTexture = (gl, filter = gl.NEAREST) => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return texture;
};

export const upload = (gl, texture, source) => {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
};

// Two images that swap roles, so a shader can read the frame it drew last time
export const createFeedback = (gl, filter) => {
    const pair = [0, 1].map(() => ({ texture: createTexture(gl, filter), buffer: gl.createFramebuffer() }));
    return {
        get last() {
            return pair[0];
        },
        get next() {
            return pair[1];
        },
        swap: () => pair.reverse(),
        resize(width, height) {
            pair.forEach(({ texture, buffer }) => {
                gl.activeTexture(gl.TEXTURE0);
                gl.bindTexture(gl.TEXTURE_2D, texture);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
                gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
                gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
            });
        },
        destroy() {
            pair.forEach(({ texture, buffer }) => {
                gl.deleteTexture(texture);
                gl.deleteFramebuffer(buffer);
            });
        },
    };
};
