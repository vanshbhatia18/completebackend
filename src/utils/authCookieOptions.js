const getAuthCookieOptions = () => {
  const secure =
    process.env.COOKIE_SECURE === "true" || process.env.NODE_ENV === "production";
  const sameSite = process.env.COOKIE_SAME_SITE || (secure ? "none" : "lax");

  return {
    httpOnly: true,
    secure,
    sameSite,
    path: "/",
  };
};

export { getAuthCookieOptions };
