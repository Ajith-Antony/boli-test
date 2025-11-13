# Redux Toolkit TypeScript Example

This example shows how to integrate Next.js with [Redux Toolkit](https://redux-toolkit.js.org).

**Redux Toolkit**(also known as "RTK" for short) provides a standardized way to write Redux logic. It includes utilities that help simplify many common use cases, including [store setup](https://redux-toolkit.js.org/api/configureStore), [creating reducers and writing immutable update logic](https://redux-toolkit.js.org/api/createreducer), and even [creating entire "slices" of state at once](https://redux-toolkit.js.org/api/createslice). This example showcases each of these features in conjunction with Next.js.

## Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vercel/next.js/tree/canary/examples/with-redux&project-name=with-redux&repository-name=with-redux)

## How to Use

Execute [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) with [npm](https://docs.npmjs.com/cli/init), [Yarn](https://yarnpkg.com/lang/en/docs/cli/create/), or [pnpm](https://pnpm.io) to bootstrap the example:

```bash
npx create-next-app --example with-redux with-redux-app
```

```bash
yarn create next-app --example with-redux with-redux-app
```

```bash
pnpm create next-app --example with-redux with-redux-app
```

Deploy it to the cloud with [Vercel](https://vercel.com/new?utm_source=github&utm_medium=readme&utm_campaign=next-example) ([Documentation](https://nextjs.org/docs/deployment)).


## Rendering Strategy & Thought Process

The app uses a hybrid rendering approach optimized for performance and scalability.

🏠 Main (Blog List) Page – Client-Side Rendering (CSR)

The initial page that lists all blogs is rendered on the client side.
Only the UI frame is rendered initially, and blog data is fetched on the client after load.

Reasoning:
Since this page primarily displays a list of blog previews fetched from an API, rendering it client-side reduces server overhead and improves responsiveness for subsequent navigations. It also allows for smoother client-side caching and background data fetching.

📰 Single Blog Page – Server-Side Rendering (SSR)

Each individual blog page is rendered on the server using SSR.

Reasoning:
Each blog post fetches a small amount of data (a single record), so server-side rendering provides faster first-load performance and ensures better SEO for static content pages. This approach gives users and crawlers immediate access to the full blog content.

⚙️ Data Fetching

The app uses RTK Query (Redux Toolkit Query) for efficient data fetching, caching, and state management.

On the main page, RTK Query handles client-side data fetching to retrieve all blogs.

Each blog uses a dynamic route (/blog/[id]), with data fetched on the server via SSR.