import { v4 as uuidv4 } from 'uuid';
import { Listing } from '@/types';

// In-memory store (persists during server lifetime)
const store: Listing[] = [
  {
    id: uuidv4(),
    title: 'Vintage Bicycle — Great Condition',
    description: 'A classic 10-speed road bike from the 1980s. Newly tuned, tires replaced. Perfect for city commuting or weekend rides.',
    price: 150,
    category: 'For Sale',
    contact: 'bikes@example.com',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Freelance Web Developer Available',
    description: 'Full-stack developer with 5 years of experience. Specializing in React, Node.js, and TypeScript. Available for short and long-term projects.',
    price: undefined,
    category: 'Services',
    contact: 'dev@example.com',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: uuidv4(),
    title: '2BR Apartment for Rent — Downtown',
    description: 'Bright and spacious 2-bedroom apartment in the heart of downtown. Modern kitchen, in-unit laundry, gym access. Utilities included.',
    price: 2200,
    category: 'Housing',
    contact: 'rentals@example.com',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Part-time Barista Wanted',
    description: 'Local coffee shop seeking enthusiastic part-time baristas. Weekends required. No experience needed — we will train you!',
    price: undefined,
    category: 'Jobs',
    contact: 'hire@coffeehouse.com',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: uuidv4(),
    title: 'iPhone 14 Pro — 256GB, Midnight Black',
    description: 'Selling my iPhone 14 Pro. Excellent condition, always kept in a case. Includes original box, charger, and two extra cables.',
    price: 750,
    category: 'For Sale',
    contact: 'sell@example.com',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Community Garden Volunteers Needed',
    description: 'Our neighborhood community garden is looking for volunteers every Saturday morning. Come enjoy fresh air and meet your neighbors!',
    price: undefined,
    category: 'Community',
    contact: 'garden@community.org',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
  },
];

export function getListings(): Listing[] {
  return [...store].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getListing(id: string): Listing | undefined {
  return store.find((l) => l.id === id);
}

export function createListing(
  data: Omit<Listing, 'id' | 'createdAt'>
): Listing {
  const listing: Listing = {
    id: uuidv4(),
    ...data,
    createdAt: new Date().toISOString(),
  };
  store.unshift(listing);
  return listing;
}

export function updateListing(
  id: string,
  data: Partial<Omit<Listing, 'id' | 'createdAt'>>
): Listing | undefined {
  const index = store.findIndex((l) => l.id === id);
  if (index === -1) return undefined;
  store[index] = { ...store[index], ...data };
  return store[index];
}

export function deleteListing(id: string): boolean {
  const index = store.findIndex((l) => l.id === id);
  if (index === -1) return false;
  store.splice(index, 1);
  return true;
}
