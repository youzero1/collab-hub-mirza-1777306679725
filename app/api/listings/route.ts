import { NextRequest, NextResponse } from 'next/server';
import { getListings, createListing } from '@/lib/store';

export async function GET() {
  const listings = getListings();
  return NextResponse.json(listings);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, description, price, category, contact } = body;

  if (!title || !description || !category) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const listing = createListing({ title, description, price, category, contact });
  return NextResponse.json(listing, { status: 201 });
}
