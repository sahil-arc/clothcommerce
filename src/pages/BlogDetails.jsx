import PageHeader from '../components/common/PageHeader'

const BlogDetails = () => (
  <div className="space-y-8 sm:space-y-10">
    <PageHeader title="How to style a capsule wardrobe" breadcrumb="Home / Journal / Details" subtitle="A polished approach to building a wardrobe that feels effortless and refined." />
    <div className="rounded-[2rem] border border-stone-200 bg-white/86 p-8 text-sm leading-8 text-stone-500 shadow-soft">
      <p>The best capsule wardrobes are built around thoughtful essentials, versatility, and a clear sense of line and proportion. Start with a strong base of neutral textures and let one or two accent pieces do the work.</p>
    </div>
  </div>
)

export default BlogDetails
