// Shared rules for voting (used by the API and the pages).
export const CHOICES = ["art", "vandalism"];
export const VOTER_COOKIE = "av_voter";
export const VOTER_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // one year
export const VOTER_ID_PATTERN = /^[0-9a-f-]{36}$/;
