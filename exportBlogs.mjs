import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const WP_API = 'https://greentastic.com.au/wp-json/wp/v2';
const SITEMAP_URL = 'https://greentastic.com.au/post-sitemap.xml';
const OUTPUT = path.join(process.cwd(), 'src', 'data', 'blog.js');

function cleanHTML(html) {
  if (!html) return '';
  return html
    // Gutenberg classes
    .replace(/\bwp-block-\S+/g, '')
    .replace(/\bhas-\S+/g, '')
    .replace(/\bis-\S+/g, '')
    .replace(/\balign\S+/g, '')
    // Inline styles
    .replace(/\sstyle="[^"]*"/g, '')
    // Empty classes
    .replace(/\sclass=""\s/g, ' ')
    .replace(/\sclass="\s*"/g, ' ')
    .replace(/\sclass="\s+/g, ' class="')
    // WP data attributes
    .replace(/\sdata-\S+="[^"]*"/g, '')
    .replace(/\saria-\S+="[^"]*"/g, '')
    // Figcaption
    .replace(/<figcaption[^>]*>/g, '<figcaption>')
    // Extra whitespace
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function readingTime(content) {
  const text = content.replace(/<[^>]+>/g, '');
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

async function fetchAllPosts() {
  const allPosts = [];
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    console.log(`Fetching page ${page}...`);
    const url = `${WP_API}/posts?per_page=100&page=${page}&_embed`;
    const res = await fetch(url);

    if (!res.ok) {
      console.error(`Page ${page} failed: ${res.status} ${res.statusText}`);
      break;
    }

    totalPages = parseInt(res.headers.get('X-WP-TotalPages') || '1');
    const posts = await res.json();
    allPosts.push(...posts);
    console.log(`  Got ${posts.length} posts (${allPosts.length} total, ${totalPages} pages)`);
    page++;
  }

  return allPosts;
}

function transformPost(post, index) {
  const featuredImage =
    post._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
  const fallbackImage = `https://images.unsplash.com/photo-${1509391366360 + index}?w=600&h=400&fit=crop`;
  const categories =
    post._embedded?.['wp:term']?.[0]?.map((c) => c.name) || [];
  const tags =
    post._embedded?.['wp:term']?.[1]?.map((t) => t.name) || [];
  const rawDate = post.date?.split('T')[0] || '';

  // Format date like "May 22, 2026"
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  let displayDate = rawDate;
  if (rawDate) {
    const [y, m, d] = rawDate.split('-');
    displayDate = `${months[parseInt(m)-1]} ${parseInt(d)}, ${y}`;
  }

  return {
    id: post.id,
    slug: post.slug,
    title: post.title?.rendered?.replace(/&#8217;/g, "'").replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/&#8211;/g, '–') || '',
    excerpt: post.excerpt?.rendered
      ? cleanHTML(post.excerpt.rendered).replace(/<[^>]+>/g, '').replace(/\[\&hellip;\]/, '…').replace(/&hellip;/, '…')
      : '',
    content: cleanHTML(post.content?.rendered || ''),
    image: featuredImage || fallbackImage,
    featuredImage: featuredImage,
    publishedAt: rawDate,
    date: displayDate,
    tag: categories[0] || 'General',
    categories,
    tags,
    description: post.excerpt?.rendered
      ? cleanHTML(post.excerpt.rendered).replace(/<[^>]+>/g, '').replace(/\[\&hellip;\]/, '…').replace(/&hellip;/, '…')
      : '',
    readingTime: readingTime(post.content?.rendered || ''),
  };
}

async function crawlSitemap() {
  console.log('API failed, crawling sitemap:', SITEMAP_URL);
  const res = await fetch(SITEMAP_URL);
  if (!res.ok) throw new Error(`Sitemap fetch failed: ${res.status}`);
  const xml = await res.text();

  const urls = [...xml.matchAll(/<loc>(https:\/\/greentastic\.com\.au\/[^<]+)<\/loc>/g)]
    .map((m) => m[1])
    .filter((u) => !u.endsWith('/post-sitemap.xml'));

  console.log(`Found ${urls.length} URLs in sitemap`);

  // Fetch each as a single post via slug
  const posts = [];
  for (const url of urls) {
    const slug = url.replace(/\/$/, '').split('/').pop();
    try {
      const apiUrl = `${WP_API}/posts?slug=${slug}&_embed`;
      const r = await fetch(apiUrl);
      if (r.ok) {
        const data = await r.json();
        if (data.length) posts.push(data[0]);
      }
    } catch (e) {
      console.warn(`Failed for ${slug}:`, e.message);
    }
  }

  return posts;
}

async function main() {
  console.log('=== Exporting Greentastic Blog Data ===\n');

  let posts;
  try {
    posts = await fetchAllPosts();
  } catch (e) {
    console.warn('REST API error:', e.message);
  }

  if (!posts || posts.length === 0) {
    console.log('Falling back to sitemap crawl...');
    posts = await crawlSitemap();
  }

  if (!posts || posts.length === 0) {
    console.error('No posts found. Aborting.');
    process.exit(1);
  }

  console.log(`\nTotal posts fetched: ${posts.length}`);

  const blogPosts = posts
    .map(transformPost)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  const fileContent = `export const blogPosts = ${JSON.stringify(blogPosts, null, 2)};

export const HERO_IMAGE = "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&h=600&fit=crop";
export const POSTS_PER_PAGE = 9;
`;

  const dir = path.dirname(OUTPUT);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  // Verify before write
  console.log(`\nWriting to: ${OUTPUT}`);
  console.log(`Content length: ${fileContent.length} bytes`);

  fs.writeFileSync(OUTPUT, fileContent, 'utf-8');

  // Verify after write
  const verify = fs.readFileSync(OUTPUT, 'utf-8');
  console.log(`Verified: ${verify.length} bytes on disk, starts with: ${verify.slice(0, 60)}`);

  console.log(`\n✅ Written ${blogPosts.length} posts to src/data/blog.js`);

  // Summary
  blogPosts.forEach((p, i) => {
    console.log(`  ${i + 1}. [${p.publishedAt}] ${p.title}`);
  });
}

main().catch((e) => {
  console.error('Fatal:', e);
  process.exit(1);
});
