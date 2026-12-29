import fs from 'node:fs/promises';
import path from 'node:path';
import { PREVIEW_URL, REPLY, REQUEST } from './messages.js';

const PRESET_NAME = /^[a-z0-9][a-z0-9-]{0,39}$/;
const RESERVED = /^(con|prn|aux|nul|com\d|lpt\d)$/; // Windows refuses these as file names

const toText = (look) => `${JSON.stringify(look, null, 4)}\n`;

// The only part of the Garage that touches files. It writes look.json and presets, nothing
// else, and everything it is sent goes through tidyLook first.
export const createFiles = (root, tidyLook) => {
    const lookFile = path.join(root, 'src/look/look.json');
    const presetFolder = path.join(root, 'src/garage/presets');
    const presetFile = (name) => {
        if (typeof name !== 'string' || !PRESET_NAME.test(name) || RESERVED.test(name)) throw new Error('Use letters, numbers and dashes for the name.');
        return path.join(presetFolder, `${name}.json`);
    };

    const readPresets = async () => {
        const files = await fs.readdir(presetFolder).catch(() => []);
        const presets = await Promise.all(files.filter((file) => file.endsWith('.json')).map(async (file) => {
            const text = await fs.readFile(path.join(presetFolder, file), 'utf8');
            try {
                return { name: file.slice(0, -5), look: tidyLook(JSON.parse(text)) };
            } catch {
                return null; // Broken by hand: leave it out, the others still work
            }
        }));
        return presets.filter(Boolean);
    };

    return {
        presets: readPresets,
        save: async ({ look }) => {
            await fs.writeFile(lookFile, toText(tidyLook(look)));
        },
        savePreset: async ({ name, look }) => {
            const file = presetFile(name);
            await fs.mkdir(presetFolder, { recursive: true });
            await fs.writeFile(file, toText(tidyLook(look)));
            return readPresets();
        },
        deletePreset: async ({ name }) => {
            await fs.rm(presetFile(name), { force: true });
            return readPresets();
        },
    };
};

// Vite plugin, development only
const garage = () => {
    let saved = null; // What the Garage last wrote to look.json

    return {
        name: 'garage',
        apply: 'serve',

        configureServer(server) {
            const { root } = server.config;
            // Loaded for each request, so it always knows the current settings
            const files = async () => {
                const { tidyLook } = await server.ssrLoadModule('/src/look/look.js');
                return { files: createFiles(root, tidyLook), tidyLook };
            };
            let queue = Promise.resolve(); // One at a time, so two saves can't mix

            server.ws.on(REQUEST, ({ id, type, data } = {}, client) => {
                queue = queue.then(async () => {
                    try {
                        const { files: actions, tidyLook } = await files();
                        if (!Object.hasOwn(actions, type)) throw new Error(`Unknown request: ${type}`);
                        if (type === 'save') saved = toText(tidyLook(data.look));
                        client.send(REPLY, { id, result: await actions[type](data) });
                    } catch (error) {
                        client.send(REPLY, { id, error: error.message });
                    }
                });
            });
        },

        // The previews inside the Garage also load the part that listens to it
        transformIndexHtml(html, { originalUrl }) {
            if (originalUrl !== PREVIEW_URL) return undefined;
            return [{ tag: 'script', attrs: { type: 'module', src: '/src/garage/receiver.js' }, injectTo: 'body' }];
        },

        // Its own saves are on screen already. A look.json edited by hand still reloads.
        async handleHotUpdate({ file, read }) {
            if (file.endsWith('/src/look/look.json') && await read() === saved) return [];
            return undefined;
        },
    };
};

export default garage;
