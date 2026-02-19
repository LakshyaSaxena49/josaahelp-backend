export function makeKey(prefix: string, payload: unknown) {
    const base =
        typeof payload === "string"
            ? payload
            : JSON.stringify(payload, Object.keys(payload as any).sort());

    return `${prefix}:${base}`;
}
