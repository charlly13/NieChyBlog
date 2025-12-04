import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
import { firebaseConfig } from '../src/firebase/config';
import { blogPostsForSeed } from '../src/lib/data';
import { slugify } from '../src/lib/utils';
import { PlaceHolderImages } from '../src/lib/placeholder-images';

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

async function seedBlogEntries() {
  const blogCollectionRef = collection(db, 'blogEntries');
  const batch = writeBatch(db);

  console.log('Starting to seed blog entries...');

  blogPostsForSeed.forEach((post) => {
    const slug = slugify(post.title);
    const docRef = doc(blogCollectionRef, slug); // Correct way to create a DocumentReference
    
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
