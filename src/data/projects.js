// Every project on the site, and the menu entries for them, come from this file.
//
// Category: { id, name, short, title, accent, lead, items }
//   id      link target, e.g. #vfx
//   name    in the side menu; short: in the bar at the bottom of phones
//   accent  neon, blue, orange or olive
//   lead    true makes the first project twice as big
//
// Item:     { type, title, note, cover, ... }
//   video      src: file in public/, optional link to the original post
//   instagram  link: post or reel address (the player is built from it)
//   audio      link: SoundCloud track address (the player is built from it)
//   link       link: opens in a new tab
//
// cover is an image in public/assets/portfolio/. `focus` is the part to keep when a phone
// crops it, as '<across> <down>' in percent. Without a cover, a plain symbol for the type
// is shown.
const MEDIA = '/assets/portfolio';

export const CATEGORIES = [
    {
        id: 'vfx',
        name: 'VFX',
        short: 'VFX',
        title: 'VFX // MOTION',
        accent: 'neon',
        lead: true,
        items: [
            {
                type: 'video',
                title: 'LIL UZI VERT',
                note: 'Kinetic typography',
                cover: `${MEDIA}/lil-uzi-vert.webp`,
                focus: '78% 50%',
                src: `${MEDIA}/lil-uzi-vert.mp4`,
                link: 'https://www.instagram.com/p/DdmeWy-I0SS/',
            },
            {
                type: 'video',
                title: 'HAPPY BIRTHDAY',
                note: 'Birthday video with a dinosaur and explosions',
                cover: `${MEDIA}/happy-birthday.webp`,
                focus: '30% 50%',
                src: `${MEDIA}/happy-birthday.mp4`,
            },
            {
                type: 'instagram',
                title: 'A SHITPOST',
                note: 'Squats in outer space',
                link: 'https://www.instagram.com/p/DJgwtcEtAt4/',
            },
        ],
    },
    {
        id: 'sound',
        name: 'SOUND',
        short: 'SOUND',
        title: 'SOUND DESIGN',
        accent: 'blue',
        items: [
            {
                type: 'audio',
                title: 'MELODIC DUBSTEP INTRO',
                note: 'Cliche 2013 melodic dubstep intro',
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
                note: 'Mashup, work in progress',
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
        name: 'GAMES // TOOLS',
        short: 'GAMES',
        title: 'GAME DEV // TOOLS',
        accent: 'orange',
        items: [
            {
                type: 'link',
                title: 'TEXT TO UNITY ANIMATION',
                note: 'ComfyUI workflow that turns a text prompt into a rig animation for Unity',
                link: 'https://github.com/ahsanTUF/ComfyUI-Workflow-for-creating-Unity-friendly-rig-animations',
            },
            {
                type: 'link',
                title: 'PROMPT ENGINEERING',
                note: 'Guide to 21 prompt patterns, beginner to advanced',
                link: 'https://github.com/ahsanTUF/Prompt-Engineering',
            },
        ],
    },
];
