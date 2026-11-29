export const PASSWORD_RULES = [
    { id: "upper", label: "At least one uppercase letter", test: (value: string) => /[A-Z]/.test(value) },
    { id: "lower", label: "At least one lowercase letter", test: (value: string) => /[a-z]/.test(value) },
    { id: "length", label: "At least 6 characters", test: (value: string) => value.length >= 6 },
];

export const isPasswordValid = (password: string) =>
    PASSWORD_RULES.every((rule) => rule.test(password));

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export const isValidUrl = (value: string) => {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
};


export const getSafeRedirect = (value: string | null | undefined, fallback = "/") =>
    value && value.startsWith("/") && !value.startsWith("//") ? value : fallback;