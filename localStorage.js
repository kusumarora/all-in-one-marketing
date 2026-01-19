export const read = (key, defaultValue) => {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (err) {
        return defaultValue;
    }
};

export const write = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const remove = (key) => {
    localStorage.removeItem(key);
};
