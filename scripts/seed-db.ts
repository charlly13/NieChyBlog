import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
import { firebaseConfig } from '../src/firebase/config';
import { blogPostsForSeed } from '../src/lib/data';
import { slugify } from '../src/lib/utils';
import { PlaceHolderImages } from '../src/lib/placeholder-images';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

// This seeder is now deprecated as we are uploading images directly.
// However, we'll leave it in place for any existing posts that might need it.
async function seedBlogEntries() {
  const blogCollectionRef = collection(db, 'blogEntries');
  const batch = writeBatch(db);

  console.log('Starting to seed blog entries with placeholder images...');

  const postsWithImageIds = [
    { ...blogPostsForSeed[0], imageId: 'blog-intro-security' },
    { ...blogPostsForSeed[1], imageId: 'blog-career-opportunities' },
    { ...blogPostsForSeed[2], imageId: 'blog-encryption' },
    { ...blogPostsForSeed[3], imageId: 'blog-cloud-virtualization' },
    { ...blogPostsForSeed[4], imageId: 'blog-web-app-security' },
    { ...blogPostsForSeed[5], imageId: 'blog-command-injection' },
    { ...blogPostsForSeed[6], imageId: 'blog-sql-injection' },
    { ...blogPostsForSeed[7], imageId: 'blog-xss' },
    { ...blogPostsForSeed[8], imageId: 'blog-path-traversal' },
    { ...blogPostsForSeed[9], imageId: 'blog-burp-suite' },
    { ...blogPostsForSeed[10], imageId: 'blog-network-analysis' },
    { ...blogPostsForSeed[11], imageId: 'blog-email-security' },
    { ...blogPostsForSeed[12], imageId: 'blog-event-logs' },
  ];

  postsWithImageIds.forEach((post) => {
    const slug = slugify(post.title);
    const docRef = doc(blogCollectionRef, slug);
    
    const postImage = PlaceHolderImages.find(p => p.id === post.imageId);
    
    batch.set(docRef, { 
        ...post, 
        slug: slug,
        id: slug,
        imageUrl: postImage?.imageUrl ?? '',
    });
  });

  try {
    await batch.commit();
    console.log(`Successfully seeded ${postsWithImageIds.length} blog entries.`);
  } catch (error) {
    console.error('Error seeding blog entries:', error);
  }
}

async function main() {
  await seedBlogEntries();
  process.exit(0);
}

main();
