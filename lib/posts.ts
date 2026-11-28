export const postCategories = ['Engineering', 'Development', 'Architecture', 'Tutorials', 'Thoughts'] as const
export type PostCategory = (typeof postCategories)[number]

export type PostBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; lang: string; code: string }

export type Post = {
  slug: string
  title: string
  excerpt: string
  category: PostCategory
  tags: string[]
  date: string
  readingTime: number
  image: string
  imageAlt: string
  featured?: boolean
  content: PostBlock[]
}

export const posts: Post[] = [
  {
    slug: 'designing-an-erp-around-a-ledger',
    title: 'Designing an ERP around a single ledger',
    excerpt:
      'Why putting double-entry accounting at the center of a petrol station ERP made every other module simpler, safer, and easier to audit.',
    category: 'Architecture',
    tags: ['ERP', 'Django', 'Accounting', 'System design'],
    date: '2026-10-14',
    readingTime: 9,
    image: '/images/blog-architecture.png',
    imageAlt: 'Interlocking concrete blocks lit in violet',
    featured: true,
    content: [
      {
        type: 'p',
        text: 'When I started building the petrol management ERP, every module wanted its own idea of truth. Sales had one number, stock had another, and accounting had a third. The fix was not more reconciliation code — it was a different centre of gravity.',
      },
      { type: 'h2', text: 'Everything is a journal entry' },
      {
        type: 'p',
        text: 'Instead of each module writing its own totals, every business event posts a balanced journal entry. A shift close, a fuel delivery, a customer payment — they all become debits and credits against well-known accounts.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `def post_shift_close(shift):
    with transaction.atomic():
        entry = JournalEntry.objects.create(ref=shift.ref)
        entry.debit(Account.CASH, shift.cash_total)
        entry.credit(Account.FUEL_SALES, shift.sales_total)
        entry.assert_balanced()`,
      },
      { type: 'h2', text: 'What it bought us' },
      {
        type: 'list',
        items: [
          'Stock, cash, and revenue can never silently drift apart',
          'Reports become queries over one table instead of glue code',
          'Auditors get a complete, immutable history for free',
        ],
      },
      { type: 'quote', text: 'Simple systems are not built by writing less code. They are built by choosing the right core.' },
      {
        type: 'p',
        text: 'The ledger added some upfront complexity, but it removed whole categories of bugs. That trade is almost always worth making.',
      },
    ],
  },
  {
    slug: 'postgres-indexes-that-matter',
    title: 'The handful of Postgres indexes that actually matter',
    excerpt:
      'A practical look at the indexes I reach for first, how to read EXPLAIN output, and when an index makes things slower.',
    category: 'Engineering',
    tags: ['PostgreSQL', 'Performance', 'Databases'],
    date: '2026-09-02',
    readingTime: 7,
    image: '/images/blog-database.png',
    imageAlt: 'Stacked dark glass discs with a lime ring of light',
    content: [
      {
        type: 'p',
        text: 'Most slow queries I see come down to the same few missing indexes. Before reaching for caching, it is worth checking what the planner is actually doing.',
      },
      { type: 'h2', text: 'Start with EXPLAIN ANALYZE' },
      {
        type: 'code',
        lang: 'sql',
        code: `EXPLAIN ANALYZE
SELECT * FROM sales
WHERE station_id = 42 AND created_at > now() - interval '7 days';`,
      },
      {
        type: 'p',
        text: 'A sequential scan on a large table is your cue. A composite index on (station_id, created_at) usually turns this into a fast index range scan.',
      },
      {
        type: 'list',
        items: ['Composite indexes in filter order', 'Partial indexes for hot subsets', 'Avoid indexing low-cardinality booleans alone'],
      },
    ],
  },
  {
    slug: 'what-i-learned-shipping-my-first-saas',
    title: 'What I learned shipping my first real product',
    excerpt:
      'Lessons on scope, feedback, and the uncomfortable gap between a working demo and software people rely on every day.',
    category: 'Thoughts',
    tags: ['Career', 'Product', 'Lessons'],
    date: '2026-07-21',
    readingTime: 6,
    image: '/images/blog-thoughts.png',
    imageAlt: 'Notebook with hand-drawn system diagrams next to a keyboard',
    content: [
      {
        type: 'p',
        text: 'The first version worked perfectly on my machine. The first week in production taught me more than the previous six months of building.',
      },
      { type: 'h2', text: 'Users do not read, they try' },
      {
        type: 'p',
        text: 'No one opened the documentation. Every unclear button became a support message. Good defaults and obvious states turned out to be the real onboarding.',
      },
      { type: 'quote', text: 'A demo proves an idea. Production proves a product.' },
    ],
  },
  {
    slug: 'building-a-design-system-with-tailwind',
    title: 'Building a small, durable design system with Tailwind',
    excerpt:
      'Tokens, a few primitives, and strict rules about when to make a new component. How to keep a UI consistent across many platforms.',
    category: 'Development',
    tags: ['Tailwind CSS', 'Design systems', 'React'],
    date: '2026-06-10',
    readingTime: 8,
    image: '/images/project-platforms.png',
    imageAlt: 'Layered website screens floating in violet light',
    content: [
      {
        type: 'p',
        text: 'Design systems fail when they try to predict everything. The ones that last start with tokens and a handful of primitives, then grow only when a pattern appears three times.',
      },
      { type: 'h2', text: 'Tokens first' },
      {
        type: 'code',
        lang: 'css',
        code: `@theme {
  --color-lime: #d3f527;
  --color-violet: #4927f5;
  --font-display: 'Space Grotesk';
}`,
      },
      { type: 'p', text: 'With tokens in place, every component inherits the same language, and rebranding becomes a one-file change.' },
    ],
  },
  {
    slug: 'django-rest-api-from-scratch',
    title: 'A clean Django REST API, from scratch',
    excerpt:
      'A step-by-step tutorial covering models, serializers, viewsets, authentication, and pagination — with conventions that scale.',
    category: 'Tutorials',
    tags: ['Django', 'REST APIs', 'Python', 'Tutorial'],
    date: '2026-04-18',
    readingTime: 12,
    image: '/images/project-api.png',
    imageAlt: 'Network graph of nodes connected by violet lines',
    content: [
      { type: 'p', text: 'This tutorial builds a small but production-shaped API for managing projects and tasks.' },
      { type: 'h2', text: '1. Define the model' },
      {
        type: 'code',
        lang: 'python',
        code: `class Task(models.Model):
    project = models.ForeignKey(Project, on_delete=models.CASCADE)
    title = models.CharField(max_length=200)
    done = models.BooleanField(default=False)`,
      },
      { type: 'h2', text: '2. Serialize and expose' },
      {
        type: 'code',
        lang: 'python',
        code: `class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.select_related("project")
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]`,
      },
      { type: 'p', text: 'From here, add pagination, filtering, and versioning — each a few lines with the right defaults.' },
    ],
  },
  {
    slug: 'state-machines-for-workflows',
    title: 'Modelling business workflows as state machines',
    excerpt:
      'How explicit states and transitions made the engineering workflow platform predictable, testable, and easy to extend.',
    category: 'Architecture',
    tags: ['State machines', 'Workflows', 'TypeScript'],
    date: '2026-02-27',
    readingTime: 10,
    image: '/images/project-workflow.png',
    imageAlt: 'Tablet showing a dark kanban board',
    content: [
      {
        type: 'p',
        text: 'A task that can be "approved" before it is "submitted" is a bug waiting to happen. State machines make impossible states unrepresentable.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `const transitions = {
  draft: ['submitted'],
  submitted: ['approved', 'rejected'],
  rejected: ['draft'],
  approved: [],
} as const`,
      },
      { type: 'p', text: 'With transitions declared as data, the UI, the API, and the tests all read from the same definition.' },
    ],
  },
  {
    slug: 'on-writing-boring-code',
    title: 'In defence of boring code',
    excerpt: 'Clever code is fun to write and expensive to read. Why I optimise for the next person — usually future me.',
    category: 'Thoughts',
    tags: ['Craft', 'Maintainability'],
    date: '2025-12-05',
    readingTime: 4,
    image: '/images/project-experiments.png',
    imageAlt: 'Black sphere surrounded by violet rings',
    content: [
      { type: 'p', text: 'Every line of code is read many more times than it is written. Boring code respects that ratio.' },
      { type: 'quote', text: 'Make it obvious, then make it fast — and only if it needs to be.' },
    ],
  },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
export const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date))

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
