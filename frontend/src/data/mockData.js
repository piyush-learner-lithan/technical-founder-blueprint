// Complete Technical Founder Curriculum Data

export const ENGINEERING_MARVELS = [
    {
        id: 'google-search',
        company: 'GOOGLE',
        title: 'The Fastest Search Engine',
        description: 'How distributed computing and PageRank enabled sub-second search across billions of pages',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400',
        valuation: '$2 Trillion',
        keyLessons: ['Distributed Systems', 'Caching Strategy', 'Custom Hardware'],
        phase: 0,
        chapter: '0.1',
        fullContent: {
            challenge: 'In 1998, search engines took 30+ seconds to return results. Larry Page and Sergey Brin needed to search billions of web pages in under a second.',
            innovations: [
                {
                    title: 'PageRank Algorithm',
                    description: 'Instead of just matching keywords, Google ranked pages by analyzing the link structure of the entire web. A page with many high-quality links pointing to it was deemed more important.'
                },
                {
                    title: 'Distributed Computing',
                    description: 'Google split their index across thousands of cheap commodity servers. A single search query hit hundreds of machines simultaneously, each searching a portion of the index.'
                },
                {
                    title: 'Caching Strategy',
                    description: 'Popular queries were cached. If someone searched for "weather," Google didn\'t recompute everything—they returned a cached result if it was recent enough.'
                },
                {
                    title: 'Custom Hardware',
                    description: 'Google eventually designed their own servers optimized specifically for search, with custom power supplies and cooling systems.'
                }
            ],
            takeaways: [
                'Architecture matters more than individual code quality',
                'Distribute work across multiple machines for speed',
                'Cache aggressively where data doesn\'t change often',
                'Sometimes you need custom solutions for unique problems'
            ],
            impact: 'Google\'s architecture became the foundation for modern cloud computing. The same principles (distributed systems, caching, custom hardware) now power AWS, Azure, and Google Cloud—the infrastructure running most of the internet.'
        }
    },
    {
        id: 'stripe-payments',
        company: 'STRIPE',
        title: 'Processing $1 Trillion',
        description: 'Using Idempotency Keys to prevent double-charges and Webhooks to handle asynchronous payment events reliably',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400',
        valuation: '$95 Billion',
        keyLessons: ['Idempotency', 'Webhooks', 'Atomic Transactions'],
        phase: 0,
        chapter: '0.2',
        fullContent: {
            challenge: 'Processing payments requires extreme reliability. A single failed transaction loses customer trust and revenue. Stripe needed 99.999% uptime (5 minutes of downtime per year maximum).',
            innovations: [
                {
                    title: 'Idempotency Keys',
                    description: 'Every API request to Stripe includes a unique idempotency key. If the same request is sent twice (due to network issues), Stripe knows to only process it once. This prevents double-charging customers.'
                },
                {
                    title: 'Atomic Transactions',
                    description: 'When you charge a customer, multiple things must happen: deduct from their account, add to merchant account, log the transaction, send receipts. If any step fails, everything rolls back.'
                },
                {
                    title: 'Webhook Events',
                    description: 'Instead of constantly polling "Did the payment succeed?", Stripe sends HTTP POST requests (webhooks) to your server when events occur. This is asynchronous communication.'
                },
                {
                    title: 'Retry Logic with Exponential Backoff',
                    description: 'If Stripe\'s request to your webhook fails, they retry with increasing delays: 1 second, 2 seconds, 4 seconds, 8 seconds... This prevents overwhelming a temporarily down server.'
                }
            ],
            takeaways: [
                'Every external API call can fail—design for retries',
                'Use unique identifiers to prevent duplicate operations',
                'Webhooks are better than polling for asynchronous events',
                'Database transactions ensure data consistency'
            ],
            impact: 'Stripe\'s reliability made it the default payment infrastructure for the internet. Their architecture patterns (idempotency, webhooks, atomic transactions) became industry standards.'
        }
    },
    {
        id: 'youtube-scale',
        company: 'YOUTUBE',
        title: 'Serving 1 Billion Hours',
        description: 'Using Polyglot Persistence (Bigtable for metadata, MySQL for users), Read Replicas, and CDNs to scale video delivery',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
        valuation: '$180 Billion',
        keyLessons: ['Polyglot Persistence', 'Read Replicas', 'Sharding'],
        phase: 0,
        chapter: '0.3',
        fullContent: {
            challenge: 'YouTube hosts 800+ million videos totaling exabytes of data. Users expect instant playback, recommendations, and comments. How do you query this much data quickly?',
            innovations: [
                {
                    title: 'Multiple Database Types',
                    description: 'YouTube doesn\'t use one database for everything: Bigtable stores video metadata, MySQL stores user accounts and subscriptions, Vitess shards MySQL across thousands of servers.'
                },
                {
                    title: 'Read Replicas',
                    description: 'YouTube\'s data is read-heavy (billions watch, millions upload). Primary database handles all writes, replica databases handle reads.'
                },
                {
                    title: 'Caching Layers',
                    description: 'Memcached for frequently accessed data (popular videos\' metadata). Videos themselves are cached on CDN servers worldwide.'
                },
                {
                    title: 'Sharding Strategy',
                    description: 'YouTube partitions data by user and video ID. User #1-1,000,000 on Server A, User #1,000,001-2,000,000 on Server B, etc.'
                }
            ],
            takeaways: [
                'Use the right database for each job (polyglot persistence)',
                'Separate reads from writes to scale',
                'Cache aggressively',
                'Shard when a single database can\'t handle the load'
            ],
            impact: 'YouTube\'s data architecture enabled them to scale from thousands to billions of users without rewriting everything. The patterns they pioneered are now standard for any large-scale application.'
        }
    },
    {
        id: 'facebook-newsfeed',
        company: 'FACEBOOK',
        title: 'News Feed at 3B Users',
        description: 'Pre-computed feeds, ranking algorithms, and React Virtual DOM for real-time updates at massive scale',
        image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400',
        valuation: '$1.3 Trillion',
        keyLessons: ['Virtual DOM', 'Feed Ranking', 'Write-time Computation'],
        phase: 1,
        chapter: '1.1',
        fullContent: {
            challenge: 'Facebook\'s News Feed must load instantly despite aggregating content from thousands of friends, pages, and groups. The feed is personalized, ranked by relevance, and updates in real-time.',
            innovations: [
                {
                    title: 'Write-time Computation',
                    description: 'Facebook doesn\'t generate your feed on-demand. A background process continuously updates your feed based on new posts. This pre-computed feed is stored in cache.'
                },
                {
                    title: 'Ranking Algorithm',
                    description: 'Each post gets a relevance score based on recency, your interactions with this person/page, engagement (likes, comments, shares), and content type.'
                },
                {
                    title: 'React Virtual DOM',
                    description: 'Facebook invented React to solve their News Feed performance problem. Only the specific post that changed re-renders, not the entire feed.'
                },
                {
                    title: 'Infinite Scroll',
                    description: 'As you scroll, Facebook loads more posts asynchronously. They preload posts before you reach the bottom to make it feel instant.'
                }
            ],
            takeaways: [
                'Precompute expensive operations (don\'t do them at request time)',
                'Rank and personalize algorithmically',
                'Update only what changed (Virtual DOM)',
                'Lazy-load content as needed'
            ],
            impact: 'Facebook\'s News Feed architecture made social media feel instant despite massive scale. React, which they open-sourced, is now used by millions of developers worldwide.'
        }
    },
    {
        id: 'figma-collab',
        company: 'FIGMA',
        title: 'Real-Time Collaboration',
        description: 'CRDTs and Operational Transformation for conflict-free multi-user editing with instant synchronization',
        image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400',
        valuation: '$20 Billion',
        keyLessons: ['CRDTs', 'Operational Transform', 'Optimistic Updates'],
        phase: 1,
        chapter: '1.2',
        fullContent: {
            challenge: 'Figma needed to let multiple designers work on the same file simultaneously, seeing each other\'s changes in real-time. When one person moves a shape, everyone else should see it move instantly.',
            innovations: [
                {
                    title: 'Operational Transformation',
                    description: 'Instead of sending final states, Figma sends operations (move the rectangle 50 pixels right). The server and each client transform these operations to account for concurrent changes.'
                },
                {
                    title: 'Optimistic Updates',
                    description: 'The client applies operations locally immediately (making the UI feel instant), then sends them to the server. The server broadcasts to all connected clients.'
                },
                {
                    title: 'Cursor Tracking',
                    description: 'Figma streams cursor position data continuously but throttles updates (20 per second) and uses interpolation to make movement look smooth.'
                },
                {
                    title: 'CRDTs (Conflict-free Replicated Data Types)',
                    description: 'Data structures designed to merge automatically without conflicts. Each change can be applied in any order and produce the same result.'
                }
            ],
            takeaways: [
                'Real-time collaboration requires treating state as operations, not snapshots',
                'Optimistic updates make apps feel fast',
                'Conflict resolution strategies are essential',
                'Debounce/throttle frequent updates'
            ],
            impact: 'Figma\'s real-time collaboration made design feel like a multiplayer game. Their patterns (operational transformation, CRDTs, optimistic updates) are now available in libraries like Yjs and Automerge.'
        }
    },
    {
        id: 'netflix-streaming',
        company: 'NETFLIX',
        title: 'Adaptive Bitrate Streaming',
        description: 'Dynamic quality adjustment based on network conditions, serving 200M+ subscribers globally',
        image: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=400',
        valuation: '$180 Billion',
        keyLessons: ['ABR Streaming', 'Buffer Management', 'CDN Architecture'],
        phase: 1,
        chapter: '1.3',
        fullContent: {
            challenge: 'Netflix streams to over 200 million subscribers simultaneously, on connections ranging from slow 3G mobile to gigabit fiber. Video must start instantly, never buffer mid-stream, and look as good as the connection allows.',
            innovations: [
                {
                    title: 'Multiple Quality Encodings',
                    description: 'Every video is encoded at multiple quality levels: 240p, 360p, 480p, 720p, 1080p, and 4K. The video is split into small chunks (4-10 seconds each).'
                },
                {
                    title: 'Adaptive Bitrate Selection',
                    description: 'The player downloads chunks one at a time, measuring download speed. If the buffer starts depleting, it requests lower quality. If growing, it requests higher quality.'
                },
                {
                    title: 'Buffer Management',
                    description: 'Netflix maintains a buffer of 30-60 seconds ahead of playback. This smooths out temporary network issues without visible buffering.'
                },
                {
                    title: 'Global CDN',
                    description: 'Netflix places cache servers (Open Connect Appliances) inside ISP networks to reduce latency and bandwidth costs.'
                }
            ],
            takeaways: [
                'Adapt to user conditions in real-time',
                'Monitor metrics and adjust behavior accordingly',
                'Buffer aggressively to handle variance',
                'Use CDNs to reduce latency globally'
            ],
            impact: 'Netflix\'s adaptive streaming means users on fast connections get 4K automatically, while slow connections still get smooth playback. This saves bandwidth costs while maximizing quality.'
        }
    },
    {
        id: 'discord-perf',
        company: 'DISCORD',
        title: 'Million Concurrent Channels',
        description: 'Virtual lists, aggressive memoization, lazy loading, and message batching for massive scale messaging',
        image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=400',
        valuation: '$15 Billion',
        keyLessons: ['Virtual Rendering', 'Memoization', 'Lazy Loading'],
        phase: 1,
        chapter: '1.4',
        fullContent: {
            challenge: 'Discord servers have thousands of channels and millions of messages. When you open a server, Discord needs to render the channel list and load the message history instantly without freezing the browser.',
            innovations: [
                {
                    title: 'Virtual Lists',
                    description: 'The channel sidebar might have thousands of channels, but Discord only creates DOM elements for visible channels. As you scroll, channels unmount and mount efficiently.'
                },
                {
                    title: 'Aggressive Memoization',
                    description: 'Each message component is heavily memoized. When a new message arrives, only that message renders, not the entire list.'
                },
                {
                    title: 'Lazy Loading',
                    description: 'Discord doesn\'t load message content until you scroll to it. They fetch the most recent 50 messages, then load older batches on demand.'
                },
                {
                    title: 'Message Batching',
                    description: 'Discord batches messages sent within a short time window into a single request, reducing network overhead.'
                }
            ],
            takeaways: [
                'Virtual rendering for long lists',
                'Memoization to prevent unnecessary renders',
                'Lazy loading of data and assets',
                'Batch network requests when possible'
            ],
            impact: 'Discord\'s performance optimizations are why it displaced Skype and Slack for gaming. Their ability to handle massive servers while feeling lightweight made them indispensable.'
        }
    },
    {
        id: 'github-perms',
        company: 'GITHUB',
        title: 'Fine-Grained Permissions',
        description: 'Multi-layer authorization with teams, protected branches, and token scopes at scale',
        image: 'https://images.unsphash.com/photo-1618401471353-b98afee0b2eb?w=400',
        valuation: '$27 Billion',
        keyLessons: ['RBAC', 'Token Scopes', 'Audit Logging'],
        phase: 2,
        chapter: '2.2',
        fullContent: {
            challenge: 'GitHub hosts millions of repositories with complex permission requirements. A repository might have public visibility, specific users with write access, teams with admin access, and organization-level permissions.',
            innovations: [
                {
                    title: 'Repository-Level Permissions',
                    description: 'Three levels: read, write, and admin. Read lets you clone and view. Write adds ability to push. Admin adds settings and destructive actions.'
                },
                {
                    title: 'Team-Based Access',
                    description: 'Organizations create teams and grant them access to multiple repositories. Teams can be nested—a "Frontend" team might be part of an "Engineering" team.'
                },
                {
                    title: 'Protected Branches',
                    description: 'The main branch might require pull request reviews before merging, even for users with write access. Some users can bypass protection rules.'
                },
                {
                    title: 'Fine-Grained Tokens',
                    description: 'API tokens with specific permissions scoped to specific repositories. A token might have read-only access to repos A and B, but write access to repo C.'
                }
            ],
            takeaways: [
                'Layer simple permission models for sophisticated access control',
                'Cache aggressively but invalidate carefully',
                'Encode permissions in tokens to avoid database lookups',
                'Always audit authorization decisions'
            ],
            impact: 'GitHub\'s permission system scales from individuals to enterprises with thousands of engineers. The fine-grained control made GitHub trustworthy for hosting sensitive code.'
        }
    },
    {
        id: 'instagram-db',
        company: 'INSTAGRAM',
        title: 'Scaling to Billions of Photos',
        description: 'Database sharding, custom ID generation, and denormalization for horizontal scaling',
        image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400',
        valuation: '$1+ Trillion',
        keyLessons: ['Sharding', 'ID Generation', 'Denormalization'],
        phase: 2,
        chapter: '2.3',
        fullContent: {
            challenge: 'Instagram started with a single PostgreSQL database. Within two years they had hundreds of millions of users uploading billions of photos. A single database couldn\'t handle the write load or store all the data.',
            innovations: [
                {
                    title: 'Sharding',
                    description: 'Instagram splits data across multiple database servers. Users 1-10 million on shard 1, users 10-20 million on shard 2, etc. This distributes the load.'
                },
                {
                    title: 'Custom ID Generation',
                    description: 'Auto-increment IDs don\'t work across shards. Instagram created 64-bit IDs composed of: Timestamp (41 bits), Shard ID (13 bits), Sequence (10 bits). Globally unique and time-ordered.'
                },
                {
                    title: 'Denormalization',
                    description: 'Instead of joining data across shards, Instagram duplicates data. When someone you follow posts, a copy of that post metadata goes to your shard\'s feed table.'
                },
                {
                    title: 'Read Replicas',
                    description: 'Each shard has a master (handles writes) and multiple replicas (handle reads). This separates read and write workloads.'
                }
            ],
            takeaways: [
                'Scaling databases requires fundamentally different architectures',
                'Sharding distributes load but complicates queries',
                'Denormalize for read performance',
                'Most applications never need sharding—vertical scaling handles most cases'
            ],
            impact: 'Instagram\'s database architecture let them scale from thousands to billions of users. The lessons they learned became industry standards for every large-scale application.'
        }
    }
];

export const CURRICULUM_DATA = {
    title: 'The Complete Software Product Developer',
    subtitle: 'From Zero to Technical Founder: A Master Curriculum',
    description: 'A comprehensive guide to becoming a one-person product organization capable of building, shipping, and scaling software products of any complexity',
    duration: '12-18 months',
    totalChapters: 35,
    totalProjects: 7,
    caseStudies: 50,
    tools: 200,
    phases: [
        {
            id: 'phase-0',
            number: 0,
            title: 'The Foundation',
            subtitle: 'Understanding How Software Actually Works',
            description: 'Build accurate mental models of the entire software stack before writing a single line of code.',
            color: '#5E35B1',
            duration: '1 month',
            project: 'Interactive explainer website showing how the web works',
            outcome: 'Mental model of the entire software stack',
            chapters: [
                {
                    id: 'ch-0-1',
                    number: '0.1',
                    title: 'The Mental Model of Software',
                    duration: '5 hours',
                    type: 'theory',
                    description: 'How computers talk to each other - the client-server architecture that powers the internet.',
                    topics: ['DNS Lookup', 'TCP Handshake', 'HTTP Request/Response', 'Browser Rendering'],
                    marvel: 'google-search',
                    project: 'Build an HTTP Request Visualizer',
                    tools: ['Browser DevTools', 'Postman', 'cURL', 'Wireshark']
                },
                {
                    id: 'ch-0-2',
                    number: '0.2',
                    title: 'The Frontend-Backend Connection',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'What happens when you submit a form - the full lifecycle of data flow.',
                    topics: ['Event Handling', 'Data Serialization', 'Server Validation', 'Response Handling'],
                    marvel: 'stripe-payments',
                    project: 'Build a Full-Stack Waitlist App',
                    tools: ['Fetch API', 'Express.js', 'JSONPlaceholder', 'Thunder Client']
                },
                {
                    id: 'ch-0-3',
                    number: '0.3',
                    title: 'How Databases Store Information',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'The fundamentals of data persistence - SQL vs NoSQL, indexes, and querying.',
                    topics: ['Relational Databases', 'NoSQL', 'Indexes', 'Query Optimization'],
                    marvel: 'youtube-scale',
                    project: 'Extend Waitlist with Analytics Dashboard',
                    tools: ['PostgreSQL', 'Prisma', 'Supabase', 'TablePlus']
                }
            ]
        },
        {
            id: 'phase-1',
            number: 1,
            title: 'Frontend Mastery',
            subtitle: 'Building Interfaces Users Love',
            description: 'Master React, state management, and modern frontend patterns to build production-grade interfaces.',
            color: '#1976D2',
            duration: '2-3 months',
            project: 'Complete task management application (Trello clone)',
            outcome: 'Master React, state management, and modern frontend patterns',
            chapters: [
                {
                    id: 'ch-1-1',
                    number: '1.1',
                    title: 'React Fundamentals',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Components, Props, State - the building blocks of modern frontend development.',
                    topics: ['Virtual DOM', 'Components', 'Props', 'State', 'JSX'],
                    marvel: 'facebook-newsfeed',
                    project: 'Build Task Management App (Part 1 - UI)',
                    tools: ['React 19', 'Vite', 'Tailwind CSS', 'shadcn/ui']
                },
                {
                    id: 'ch-1-2',
                    number: '1.2',
                    title: 'Advanced State Management',
                    duration: '12 hours',
                    type: 'theory',
                    description: 'Context, Reducers, and Global State - solving the props drilling problem.',
                    topics: ['Context API', 'useReducer', 'Zustand', 'Redux Toolkit'],
                    marvel: 'figma-collab',
                    project: 'Add Real-Time Collaboration',
                    tools: ['React Context', 'Zustand', 'Liveblocks', 'Yjs']
                },
                {
                    id: 'ch-1-3',
                    number: '1.3',
                    title: 'React Hooks Deep Dive',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'useEffect, Custom Hooks, and Side Effects - mastering the component lifecycle.',
                    topics: ['useEffect', 'Custom Hooks', 'Data Fetching', 'Subscriptions'],
                    marvel: 'netflix-streaming',
                    project: 'Add Data Persistence and Auto-Save',
                    tools: ['TanStack Query', 'SWR', 'usehooks-ts', 'Axios']
                },
                {
                    id: 'ch-1-4',
                    number: '1.4',
                    title: 'Performance Optimization',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Memoization, Code Splitting, and Rendering Optimization for production apps.',
                    topics: ['React.memo', 'useMemo', 'useCallback', 'Code Splitting', 'Virtual Lists'],
                    marvel: 'discord-perf',
                    project: 'Optimize Performance and Add Advanced Features',
                    tools: ['React DevTools', 'Lighthouse', 'react-window', 'Bundle Analyzer']
                }
            ]
        },
        {
            id: 'phase-2',
            number: 2,
            title: 'Backend & APIs',
            subtitle: 'Building the Server-Side Foundation',
            description: 'Master backend architecture, databases, and API design for scalable applications.',
            color: '#388E3C',
            duration: '2-3 months',
            project: 'Multi-user SaaS with auth, payments, and file uploads',
            outcome: 'Master backend architecture, databases, and API design',
            chapters: [
                {
                    id: 'ch-2-1',
                    number: '2.1',
                    title: 'REST API Design Principles',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'What makes a good API - resources, HTTP methods, status codes, and best practices.',
                    topics: ['REST Principles', 'HTTP Methods', 'Status Codes', 'API Versioning'],
                    marvel: 'stripe-payments',
                    project: 'Build SaaS Backend API (Part 1)',
                    tools: ['Express.js', 'Fastify', 'Postman', 'Swagger']
                },
                {
                    id: 'ch-2-2',
                    number: '2.2',
                    title: 'Authentication & Authorization',
                    duration: '12 hours',
                    type: 'theory',
                    description: 'Sessions, JWTs, and RBAC - securing your API properly.',
                    topics: ['Sessions', 'JWT', 'Password Hashing', 'RBAC', 'OAuth'],
                    marvel: 'github-perms',
                    project: 'Add Authentication and Authorization',
                    tools: ['Passport.js', 'Auth.js', 'bcrypt', 'jsonwebtoken']
                },
                {
                    id: 'ch-2-3',
                    number: '2.3',
                    title: 'Database Design & Optimization',
                    duration: '15 hours',
                    type: 'theory',
                    description: 'Relationships, Indexes, and Query Performance for production databases.',
                    topics: ['Normalization', 'Relationships', 'Indexes', 'N+1 Problem', 'Transactions'],
                    marvel: 'instagram-db',
                    project: 'Optimize Database and Add Complex Features',
                    tools: ['PostgreSQL', 'Prisma', 'pgAdmin', 'EXPLAIN ANALYZE']
                },
                {
                    id: 'ch-2-4',
                    number: '2.4',
                    title: 'File Uploads & Storage',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'Handling user-generated content with S3, CDNs, and image processing.',
                    topics: ['Object Storage', 'Pre-signed URLs', 'Image Processing', 'CDN'],
                    marvel: null,
                    project: 'Add File Upload System',
                    tools: ['AWS S3', 'Cloudflare R2', 'Sharp', 'Multer']
                }
            ]
        },
        {
            id: 'phase-3',
            number: 3,
            title: 'Full-Stack Integration',
            subtitle: 'Connecting All the Pieces',
            description: 'Learn to architect complete applications with proper separation of concerns.',
            color: '#F57C00',
            duration: '2 months',
            project: 'Complete SaaS application with real users',
            outcome: 'Ship a complete, production-ready SaaS product',
            chapters: [
                {
                    id: 'ch-3-1',
                    number: '3.1',
                    title: 'API Integration Patterns',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Connecting frontend to backend with proper error handling and loading states.',
                    topics: ['Data Fetching', 'Error Boundaries', 'Loading States', 'Optimistic Updates'],
                    marvel: null,
                    project: 'Connect Frontend to Your Backend',
                    tools: ['TanStack Query', 'Axios', 'React Error Boundary']
                },
                {
                    id: 'ch-3-2',
                    number: '3.2',
                    title: 'Real-Time Features',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'WebSockets, Server-Sent Events, and building real-time applications.',
                    topics: ['WebSockets', 'SSE', 'Socket.io', 'Real-time Databases'],
                    marvel: 'figma-collab',
                    project: 'Add Real-Time Notifications',
                    tools: ['Socket.io', 'Pusher', 'Ably', 'Supabase Realtime']
                },
                {
                    id: 'ch-3-3',
                    number: '3.3',
                    title: 'Payment Integration',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Stripe integration for subscriptions, one-time payments, and billing.',
                    topics: ['Stripe API', 'Webhooks', 'Subscriptions', 'Invoicing'],
                    marvel: 'stripe-payments',
                    project: 'Add Subscription Billing',
                    tools: ['Stripe', 'Stripe CLI', 'Stripe Dashboard']
                },
                {
                    id: 'ch-3-4',
                    number: '3.4',
                    title: 'Email & Notifications',
                    duration: '5 hours',
                    type: 'theory',
                    description: 'Transactional emails, push notifications, and in-app messaging.',
                    topics: ['Email Services', 'Push Notifications', 'In-App Messaging'],
                    marvel: null,
                    project: 'Build Notification System',
                    tools: ['Resend', 'SendGrid', 'React Email', 'Web Push']
                }
            ]
        },
        {
            id: 'phase-4',
            number: 4,
            title: 'DevOps & Deployment',
            subtitle: 'From Code to Production',
            description: 'Learn to deploy, monitor, and scale applications in production environments.',
            color: '#00ACC1',
            duration: '1-2 months',
            project: 'Fully deployed SaaS with CI/CD and monitoring',
            outcome: 'Deploy and operate production systems confidently',
            chapters: [
                {
                    id: 'ch-4-1',
                    number: '4.1',
                    title: 'Docker & Containers',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Containerization fundamentals for consistent deployment environments.',
                    topics: ['Docker', 'Images', 'Containers', 'Docker Compose'],
                    marvel: null,
                    project: 'Containerize Your Application',
                    tools: ['Docker', 'Docker Compose', 'Docker Hub']
                },
                {
                    id: 'ch-4-2',
                    number: '4.2',
                    title: 'CI/CD Pipelines',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'Automated testing and deployment with GitHub Actions.',
                    topics: ['GitHub Actions', 'Testing', 'Deployment Automation'],
                    marvel: null,
                    project: 'Set Up CI/CD Pipeline',
                    tools: ['GitHub Actions', 'Jest', 'Playwright']
                },
                {
                    id: 'ch-4-3',
                    number: '4.3',
                    title: 'Cloud Deployment',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Deploying to AWS, Vercel, and Railway for production workloads.',
                    topics: ['AWS', 'Vercel', 'Railway', 'DNS', 'SSL'],
                    marvel: null,
                    project: 'Deploy to Production',
                    tools: ['Vercel', 'Railway', 'AWS', 'Cloudflare']
                },
                {
                    id: 'ch-4-4',
                    number: '4.4',
                    title: 'Monitoring & Observability',
                    duration: '6 hours',
                    type: 'theory',
                    description: 'Logging, metrics, and alerting for production applications.',
                    topics: ['Logging', 'Metrics', 'Alerting', 'Error Tracking'],
                    marvel: null,
                    project: 'Add Production Monitoring',
                    tools: ['Sentry', 'Datadog', 'Grafana', 'Axiom']
                }
            ]
        },
        {
            id: 'phase-5',
            number: 5,
            title: 'System Design',
            subtitle: 'Designing for Scale',
            description: 'Learn to architect systems that handle millions of users and terabytes of data.',
            color: '#E91E63',
            duration: '2 months',
            project: 'Design document for a billion-user system',
            outcome: 'Design systems that scale to millions of users',
            chapters: [
                {
                    id: 'ch-5-1',
                    number: '5.1',
                    title: 'Scalability Fundamentals',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Horizontal vs vertical scaling, load balancing, and caching strategies.',
                    topics: ['Scaling Strategies', 'Load Balancing', 'Caching', 'CDNs'],
                    marvel: 'youtube-scale',
                    project: 'Scale Your SaaS to 10x Load',
                    tools: ['Redis', 'Nginx', 'CloudFlare', 'HAProxy']
                },
                {
                    id: 'ch-5-2',
                    number: '5.2',
                    title: 'Database Scaling',
                    duration: '12 hours',
                    type: 'theory',
                    description: 'Sharding, replication, and distributed databases.',
                    topics: ['Sharding', 'Replication', 'CAP Theorem', 'Distributed Databases'],
                    marvel: 'instagram-db',
                    project: 'Implement Database Scaling',
                    tools: ['PlanetScale', 'CockroachDB', 'Vitess']
                },
                {
                    id: 'ch-5-3',
                    number: '5.3',
                    title: 'Microservices Architecture',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'When and how to split monoliths into services.',
                    topics: ['Microservices', 'Service Communication', 'API Gateway'],
                    marvel: null,
                    project: 'Extract a Microservice',
                    tools: ['Kong', 'Traefik', 'gRPC', 'RabbitMQ']
                },
                {
                    id: 'ch-5-4',
                    number: '5.4',
                    title: 'Message Queues & Async Processing',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Background jobs, event-driven architecture, and message brokers.',
                    topics: ['Message Queues', 'Redis', 'RabbitMQ', 'Event-Driven'],
                    marvel: null,
                    project: 'Add Background Job Processing',
                    tools: ['BullMQ', 'Redis', 'RabbitMQ', 'Temporal']
                }
            ]
        },
        {
            id: 'phase-6',
            number: 6,
            title: 'AI Integration',
            subtitle: 'Building with AI',
            description: 'Integrate AI capabilities into your products using modern LLMs and ML APIs.',
            color: '#7C4DFF',
            duration: '1-2 months',
            project: 'AI-powered feature for your SaaS',
            outcome: 'Build AI-powered features into any product',
            chapters: [
                {
                    id: 'ch-6-1',
                    number: '6.1',
                    title: 'LLM Integration',
                    duration: '8 hours',
                    type: 'theory',
                    description: 'Using OpenAI, Anthropic, and other LLM APIs in your applications.',
                    topics: ['OpenAI API', 'Prompt Engineering', 'Streaming', 'Cost Management'],
                    marvel: null,
                    project: 'Add AI Chat to Your App',
                    tools: ['OpenAI API', 'Anthropic API', 'Vercel AI SDK']
                },
                {
                    id: 'ch-6-2',
                    number: '6.2',
                    title: 'RAG & Vector Databases',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Retrieval-Augmented Generation for knowledge-based AI.',
                    topics: ['Embeddings', 'Vector DBs', 'RAG', 'Knowledge Bases'],
                    marvel: null,
                    project: 'Build a Knowledge Assistant',
                    tools: ['Pinecone', 'Weaviate', 'LangChain', 'LlamaIndex']
                },
                {
                    id: 'ch-6-3',
                    number: '6.3',
                    title: 'AI Agent Patterns',
                    duration: '10 hours',
                    type: 'theory',
                    description: 'Building autonomous AI agents that can use tools and take actions.',
                    topics: ['AI Agents', 'Tool Use', 'Chain of Thought', 'Autonomy'],
                    marvel: null,
                    project: 'Build an AI Agent',
                    tools: ['LangGraph', 'AutoGPT', 'CrewAI', 'Semantic Kernel']
                }
            ]
        },
        {
            id: 'phase-7',
            number: 7,
            title: 'Business & Leadership',
            subtitle: 'From Engineer to Founder',
            description: 'Product thinking, metrics, pricing, and the business skills to launch.',
            color: '#795548',
            duration: '1 month',
            project: 'Launch your product',
            outcome: 'Launch and grow a real product business',
            chapters: [
                {
                    id: 'ch-7-1',
                    number: '7.1',
                    title: 'Product Thinking & Metrics',
                    duration: '4 hours',
                    type: 'business',
                    description: 'North Star metrics, product-market fit, and data-driven decisions.',
                    topics: ['Product Metrics', 'PMF', 'Analytics', 'A/B Testing'],
                    marvel: null,
                    project: 'Define Your Product Metrics',
                    tools: ['Mixpanel', 'Amplitude', 'PostHog', 'Google Analytics']
                },
                {
                    id: 'ch-7-2',
                    number: '7.2',
                    title: 'Pricing Psychology & Growth',
                    duration: '4 hours',
                    type: 'business',
                    description: 'Pricing strategies, growth loops, and monetization.',
                    topics: ['Pricing', 'Growth Loops', 'Conversion', 'Retention'],
                    marvel: null,
                    project: 'Design Your Pricing Strategy',
                    tools: ['Stripe Billing', 'ProfitWell', 'ChartMogul']
                },
                {
                    id: 'ch-7-3',
                    number: '7.3',
                    title: 'Legal, Compliance & IP',
                    duration: '3 hours',
                    type: 'business',
                    description: 'Terms of service, privacy policies, and protecting your work.',
                    topics: ['Legal', 'Privacy', 'Terms', 'IP Protection'],
                    marvel: null,
                    project: 'Set Up Legal Foundation',
                    tools: ['Termly', 'Iubenda', 'Clerk', 'Stripe Atlas']
                },
                {
                    id: 'ch-7-4',
                    number: '7.4',
                    title: 'Incident Handling & Leadership',
                    duration: '3 hours',
                    type: 'business',
                    description: 'Managing incidents, leading teams, and founder mindset.',
                    topics: ['Incident Response', 'Leadership', 'Team Management'],
                    marvel: null,
                    project: 'Create Incident Playbook',
                    tools: ['PagerDuty', 'Linear', 'Notion']
                },
                {
                    id: 'ch-7-5',
                    number: '7.5',
                    title: 'Launch Your Product',
                    duration: '8 hours',
                    type: 'project',
                    description: 'The final capstone - launching your product to real users.',
                    topics: ['Launch Strategy', 'Marketing', 'User Acquisition'],
                    marvel: null,
                    project: 'Launch to Real Users',
                    tools: ['Product Hunt', 'Twitter/X', 'Indie Hackers', 'Hacker News']
                }
            ]
        }
    ]
};

export default CURRICULUM_DATA;
