import { connectToDatabase } from '@/lib/mongodb';
import { Counter } from '@/lib/models/Counter';
import { NextRequest, NextResponse } from 'next/server';
import { Types } from 'mongoose';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const id = params.id;

    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid counter ID' }, { status: 400 });
    }

    const body = await request.json();
    const { endDate } = body;

    if (!endDate) {
      return NextResponse.json(
        { error: 'endDate is required' },
        { status: 400 }
      );
    }

    const counter = await Counter.findByIdAndUpdate(
      id,
      {
        status: 'closed',
        endDate: new Date(endDate),
      },
      { new: true }
    );

    if (!counter) {
      return NextResponse.json({ error: 'Counter not found' }, { status: 404 });
    }

    return NextResponse.json({
      status: 'closed',
      endDate: counter.endDate,
    });
  } catch (error) {
    console.error('Error closing counter:', error);
    return NextResponse.json({ error: 'Failed to close counter' }, { status: 500 });
  }
}
