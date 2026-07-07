import { connectToDatabase } from '@/lib/mongodb';
import { Counter } from '@/lib/models/Counter';
import { NextRequest, NextResponse } from 'next/server';
import { Types } from 'mongoose';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const id = params.id;

    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid counter ID' }, { status: 400 });
    }

    const counter = await Counter.findById(id);

    if (!counter) {
      return NextResponse.json({ error: 'Counter not found' }, { status: 404 });
    }

    return NextResponse.json(counter);
  } catch (error) {
    console.error('Error fetching counter:', error);
    return NextResponse.json({ error: 'Failed to fetch counter' }, { status: 500 });
  }
}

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
    const counter = await Counter.findByIdAndUpdate(id, body, { new: true });

    if (!counter) {
      return NextResponse.json({ error: 'Counter not found' }, { status: 404 });
    }

    return NextResponse.json(counter);
  } catch (error) {
    console.error('Error updating counter:', error);
    return NextResponse.json({ error: 'Failed to update counter' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectToDatabase();
    const id = params.id;

    if (!Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid counter ID' }, { status: 400 });
    }

    const counter = await Counter.findByIdAndDelete(id);

    if (!counter) {
      return NextResponse.json({ error: 'Counter not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Counter deleted successfully' });
  } catch (error) {
    console.error('Error deleting counter:', error);
    return NextResponse.json({ error: 'Failed to delete counter' }, { status: 500 });
  }
}
