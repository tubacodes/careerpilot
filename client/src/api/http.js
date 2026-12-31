export async function request(path, customOptions = {}) {
    const defaultOptions = {
        credentials: 'include',
        method: 'GET',
    };
    const defaultHeader = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    };
    const mergedOptions = {
        ...defaultOptions,
        ...customOptions,
        headers: {
            ...defaultHeader,
            ...customOptions.headers,
        },
    };

    const response = await fetch(path, mergedOptions);
    const text = await response.text();

    let data = null;
    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        const message =
            (data && typeof data === 'object' && data.message) ||
            `HTTP Error ${response.status}`;
        const err = new Error(message);
        err.status = response.status;
        throw err;
    }

    return data;
}