import { readdir, readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import sharp from "sharp";

const sizes = JSON.parse(await readFile(new URL("../image-sizes.json", import.meta.url), "utf8"));
const widths = [...sizes.imageSizes, ...sizes.deviceSizes];
const outDir = "out";

const findImages = async (dir) => {
    const entries = await readdir(dir, { withFileTypes: true });
    const nested = await Promise.all(entries.map((entry) => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) return findImages(path);
        return /\.(jpe?g|png)$/i.test(entry.name) ? [path] : [];
    }));
    return nested.flat();
};

const images = await findImages(join(outDir, "images"));

await Promise.all(images.flatMap((image) => widths.map((width) =>
    sharp(image)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(image.slice(0, -extname(image).length) + `-${width}.webp`),
)));

console.log(`WebP: ${images.length} obrazków × ${widths.length} szerokości`);
