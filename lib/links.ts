// Registration is closed while the dashboard is sunset, so the site links to pages that work instead of a sign up form.
// Pricing plans that need an account link to the notice on the login page.
export const LOGIN_PAGE = "/login";
export const CONTACT_URL = "mailto:support@maxtest.id";

export function signupUrl(): string {
  return LOGIN_PAGE;
}
