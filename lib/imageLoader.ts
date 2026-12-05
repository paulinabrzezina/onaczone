type LoaderProps = { src: string; width: number };

export default function imageLoader({ src, width }: LoaderProps) {
    if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
    return src.replace(/\.(jpe?g|png)$/i, `-${width}.webp`);
}
