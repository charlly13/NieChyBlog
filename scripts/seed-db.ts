import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch } from 'firebase/firestore';
import { firebaseConfig } from '../src/firebase/config';
import { blogPostsForSeed } from '../src/lib/data';
import { slugify } from '../src/lib/utils';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

async function seedBlogEntries() {
  const blogCollection = collection(db, 'blogEntries');
  const batch = writeBatch(db);

  console.log('Starting to seed blog entries...');

  blogPostsForSeed.forEach((post) => {
    const slug = slugify(post.title);
    const docRef = blogCollection.doc(slug);
    batch.set(docRef, { 
        ...post, 
        slug: slug,
        id: slug,
    });
  });

  try {
    await batch.commit();
    console.log(`Successfully seeded ${blogPostsForSeed.length} blog entries.`);
  } catch (error) {
    console.error('Error seeding blog entries:', error);
  }
}

async function main() {
  await seedBlogEntries();
  process.exit(0);
}

main();
