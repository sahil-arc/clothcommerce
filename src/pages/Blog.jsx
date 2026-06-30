import PageHeader from '../components/common/PageHeader'
import { blogPosts } from '../data/mockData'

const Blog = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="Journal" breadcrumb="Home / Journal" subtitle="Read editorial stories, styling notes, and brand updates." />
    <div className="grid gap-6 md:grid-cols-2">
      {blogPosts.map((post) => (
        <article key={post.id} className="rounded-[2rem] border border-stone-200 bg-white/86 p-6 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700">{post.category}</p>
          <h2 className="mt-3 text-2xl font-semibold text-stone-900">{post.title}</h2>
          <p className="mt-3 text-sm leading-7 text-stone-500">{post.excerpt}</p>
        </article>
      ))}
    </div>
  </div>
)

export default Blog
