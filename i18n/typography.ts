export const noOrphans = (value: string) => value.replace(/(?<=^|\s)([aiouwz])\s+/giu, "$1 ");

export const noOrphansDeep = <T>(value: T): T => {
    if (typeof value === "string") return noOrphans(value) as T;
    if (Array.isArray(value)) return value.map(noOrphansDeep) as T;
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, noOrphansDeep(item)])) as T;
    }
    return value;
};
