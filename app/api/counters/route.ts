import { connectToDatabase } from '@/lib/mongodb';
import { Counter } from '@/lib/models/Counter';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const counters = await Counter.find({}).select('_id title status type');
    return NextResponse.json(counters);
  } catch (error) {
    console.error('Error fetching counters:', error);
    return NextResponse.json({ error: 'Failed to fetch counters' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();
    const { title, emoji, color, type, startDate, purchasePrice, notes } = body;

    if (!title || !emoji || !color || !type || !startDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const counter = new Counter({
      title,
      emoji,
      color,
      type,
      startDate: new Date(startDate),
      purchasePrice: purchasePrice || 0,
      notes: notes || '',
      status: 'active',
    });

    await counter.save();
    return NextResponse.json(counter, { status: 201 });
  } catch (error) {
    console.error('Error creating counter:', error);
    return NextResponse.json({ error: 'Failed to create counter' }, { status: 500 });
  }
}
