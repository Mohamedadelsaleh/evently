import { authMiddleware } from "@clerk/nextjs";

// This example protects all routes including api/trpc routes
// Please edit this to allow other routes to be public as needed.
// See https://clerk.com/docs/references/nextjs/auth-middleware for more information about configuring your Middleware

export default authMiddleware({
    publicRoutes: [
        '/',
        '/events/:id',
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

// Only routes that genuinely need an identity pass through Clerk. The public
// surface - the home page, every event page, the webhooks - stays plain Next.js, so
// a link unfurler or a reader without JavaScript gets the page, not a challenge.
export const config = {
    matcher: [
        '/profile(.*)',
        '/orders(.*)',
        '/events/create-event(.*)',
        '/events/:id/update(.*)',
        '/sign-in(.*)',
        '/sign-up(.*)',
        '/api/uploadthing(.*)'
    ],
};
