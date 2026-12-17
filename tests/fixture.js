// fixture.js
import { test as base, expect } from '@playwright/test';

const AD_PATTERN = /doubleclick\.net|googlesyndication\.com|googleadservices\.com|adservice\.google\.com|adnxs\.com|taboola\.com|outbrain\.com/;

export const test = base.extend({
context: async ({ context }, use) => {
await context.route(AD_PATTERN, (route) => route.abort());
await use(context);
},
});

export { expect };

