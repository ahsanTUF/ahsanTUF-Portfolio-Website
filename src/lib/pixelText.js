import { createLayer } from './canvas';

// Canvas text is smoothed at the edges. This makes every pixel either there or not.
export const harden = (canvas, threshold = 110) => {
    const ctx = canvas.getContext('2d');
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 3; i < image.data.length; i += 4) image.data[i] = image.data[i] > threshold ? 255 : 0;
    ctx.putImageData(image, 0, 0);
    return canvas;
};

// A copy of a drawing in one flat colour
export const tint = (source, colour) => {
    const canvas = createLayer(source.width, source.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(source, 0, 0);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = colour;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    return canvas;
};

// Text filling a box, with a hard outline and an optional offset layer behind it
export const textArt = (text, width, height, { font, fill, outline, offset, tilt = 0 }) => {
    const canvas = createLayer(width, height, true);
    const ctx = canvas.getContext('2d');
    ctx.font = `100px ${font}`;
    const box = ctx.measureText(text);
    const tall = box.actualBoundingBoxAscent + box.actualBoundingBoxDescent;
    const wide = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
    const size = Math.min((width - 10) / wide, (height - 10) / tall) * 100 * (1 - Math.abs(tilt));
    ctx.font = `${size}px ${font}`;
    ctx.translate(width / 2, height / 2);
    ctx.rotate(tilt);
    const x = ((box.actualBoundingBoxLeft - box.actualBoundingBoxRight) / 2) * (size / 100);
    const y = ((box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2) * (size / 100);
    ctx.lineJoin = 'round';
    if (offset) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = offset;
        ctx.strokeText(text, x + 2, y + 2);
    }
    if (outline) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = outline;
        ctx.strokeText(text, x, y);
    }
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
    return harden(canvas);
};

// Turns rows of characters into a drawing. `colours` maps characters to colours.
export const spriteArt = (rows, colours, size = 1) => {
    const canvas = createLayer(rows[0].length * size, rows.length * size, true);
    const ctx = canvas.getContext('2d');
    rows.forEach((row, y) => [...row].forEach((cell, x) => {
        if (!colours[cell]) return;
        ctx.fillStyle = colours[cell];
        ctx.fillRect(x * size, y * size, size, size);
    }));
    return canvas;
};
