// Everything in the Portfolio section and its menu comes from this file.
//
// Category: { id, title, items }           id is the link target, e.g. #vfx
//           add `wip: true` and no items to show the melting work-in-progress panel
//
// Item:     { type, title, note, cover | scene, ... }
//   video      src: file in public/, optional link to the original post
//   instagram  link: post or reel address (the player is built from it)
//   audio      link: SoundCloud track address (the player is built from it)
//   link       link: opens in a new tab
//
// cover is an image in public/assets/portfolio/. Without one, name a moving pixel
// drawing from components/Projects/pixelScenes.js in `scene`.
const MEDIA = '/assets/portfolio';

export const CATEGORIES = [
    {
        id: '3d',
        title: '3D ART',
        wip: true,
    },
    {
        id: 'vfx',
        title: 'VFX // MOTION',
        items: [
            {
                type: 'video',
                title: 'LIL UZI VERT',
                note: 'Kinetic typography, which means the words move while he says them',
                cover: `${MEDIA}/lil-uzi-vert.webp`,
                src: `${MEDIA}/lil-uzi-vert.mp4`,
                link: 'https://www.instagram.com/p/DdmeWy-I0SS/',
            },
            {
                type: 'video',
                title: 'HAPPY BIRTHDAY',
                note: 'There is a dinosaur in this, and explosions, and it wishes you a happy birthday',
                cover: `${MEDIA}/happy-birthday.webp`,
                src: `${MEDIA}/happy-birthday.mp4`,
            },
            {
                type: 'instagram',
                title: 'A SHITPOST',
                note: 'A man is doing a squat in outer space',
                scene: 'space',
                link: 'https://www.instagram.com/p/DJgwtcEtAt4/',
            },
        ],
    },
    {
        id: 'sound',
        title: 'SOUND DESIGN',
        items: [
            {
                type: 'audio',
                title: 'MELODIC DUBSTEP INTRO',
                note: 'Cliche 2013 melodic dubstep intro',
                scene: 'speakers',
                link: 'https://soundcloud.com/chunkybingus/melodic_dubstep_intro-2023',
            },
            {
                type: 'audio',
                title: 'SKY (BINGUS FLIP)',
                note: "I fixed the beat for Clayboi's Parti",
                cover: `${MEDIA}/playboi-carti-sky-flip.webp`,
                link: 'https://soundcloud.com/chunkybingus/playboi-carti-sky-ahsantuf-flip',
            },
            {
                type: 'audio',
                title: 'ROCKSTAR x PEECHAY HUTT',
                note: 'A mashup of the two, I am still working on it',
                cover: `${MEDIA}/rockstar-x-peechay-hutt.webp`,
                link: 'https://soundcloud.com/chunkybingus/wip-rockstar-x-peechay-hutt-mashup',
            },
            {
                type: 'audio',
                title: 'BORED',
                note: 'I need 7 Grammys for each track',
                cover: `${MEDIA}/bored.webp`,
                link: 'https://soundcloud.com/chunkybingus/bored-1',
            },
        ],
    },
    {
        id: 'games',
        title: 'GAME DEV // TOOLS',
        items: [
            {
                type: 'link',
                title: 'TEXT TO UNITY ANIMATION',
                note: 'You type what the person should do, and he does it, as an animation that Unity can open. It works on an 8 GB graphics card',
                scene: 'walker',
                link: 'https://github.com/ahsanTUF/ComfyUI-Workflow-for-creating-Unity-friendly-rig-animations',
            },
            {
                type: 'link',
                title: 'PROMPT ENGINEERING',
                note: '21 ways to ask a computer for something, starting from the easy ones',
                scene: 'prompt',
                link: 'https://github.com/ahsanTUF/Prompt-Engineering',
            },
        ],
    },
];
