const registrationCookieName = "registered";
const registrationCookieMaxAge = 60 * 60 * 24 * 60; // 60 Tage

function markAsRegistered() {
    document.cookie = `${registrationCookieName}=true; max-age=${registrationCookieMaxAge}; path=/; SameSite=Lax`;
}

function isRegistered() {
    return document.cookie
        .split("; ")
        .some((cookie) => cookie === `${registrationCookieName}=true`);
}
