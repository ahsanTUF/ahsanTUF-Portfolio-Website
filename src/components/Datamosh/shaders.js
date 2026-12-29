// One predicted video frame. Every 8x8 block copies the last frame from wherever its
// motion vector points.
export const FEEDBACK = `
uniform sampler2D previous;
uniform sampler2D clean;
uniform vec2 size;
uniform float time;
uniform float refresh;
uniform float flow;
uniform vec2 pointer;
uniform vec2 push;

void main() {
    if (refresh > .5) {
        gl_FragColor = vec4(texture2D(clean, uv).rgb, 1.);
        return;
    }
    vec2 block = floor(uv * size / 8.);
    vec2 centre = (block + .5) * 8. / size;
    float luck = random(block + floor(time * .8) * 7.);
    float column = random(vec2(floor(block.x / 2.), 3.));

    // Everything sags, some columns much faster, with a slow sideways wobble
    vec2 motion = vec2(sin(centre.y * 8. + time * 1.3) * 1.4 + (luck - .5) * 2., -.4 - column * 2.6 - luck) * flow;
    vec2 away = (centre - pointer) * vec2(size.x / size.y, 1.);
    motion += push * smoothstep(.45, 0., length(away));
    motion = floor(motion + .5);

    vec3 colour = texture2D(previous, uv - motion / size).rgb;

    // Compression error slowly turns the picture into slime
    float light = dot(colour, vec3(.3, .6, .1));
    vec3 slime = mix(vec3(.02, .16, .12), vec3(.69, .95, .2), smoothstep(.05, .6, light));
    colour = mix(colour, slime, .022 * flow);

    // A few blocks still receive their real pixels
    float lucky = step(.994, random(block * 1.3 + floor(time * 12.) * 3.));
    colour = mix(colour, texture2D(clean, uv).rgb, lucky);
    gl_FragColor = vec4(colour, 1.);
}`;

// Shows the broken video with its colour channels out of register.
export const DISPLAY = `
uniform sampler2D video;
uniform vec2 size;

void main() {
    vec2 slip = vec2(5. / size.x, 0.);
    vec3 colour = vec3(texture2D(video, uv + slip).r, texture2D(video, uv).g, texture2D(video, uv - slip).b);
    colour *= .82 + .18 * step(.5, fract(gl_FragCoord.y / 6.));
    gl_FragColor = vec4(colour, 1.);
}`;
