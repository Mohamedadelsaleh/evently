import { authMiddleware } from "@clerk/nextjs";

// Clerk only runs where the app actually needs a session: the signed-in pages,
// the sign-in/sign-up screens and the webhook. The public pages (the home page
// and every event detail page) never touch Clerk, so a stranger, a crawler or a
// link unfurler gets the page itself instead of Clerk's dev-instance
// interstitial. Anything that reads auth() server-side must be listed here.
export default authMiddleware({
    publicRoutes: [
        '/sign-in(.*)',
        '/sign-up(.*)',
        '/api/webhook/clerk',
        '/api/webhook/stripe',
        '/api/uploadthing'
    ],
    ignoredRoutes: [
        '/api/webhook/clerk',
        '/api/webhook/stripe',
        '/api/uploadthing'
    ]
});

export const config = {
    matcher: [
        '/profile(.*)',
        '/orders(.*)',
        '/events/create-event(.*)',
        '/events/:id/update(.*)',
        '/sign-in(.*)',
        '/sign-up(.*)',
        '/(api|trpc)(.*)'
    ],
};
