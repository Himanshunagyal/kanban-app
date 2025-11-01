// import { NextResponse } from 'next/server';
// import DailyUpdate from '../../../lib/models/DailyUpdate';
// import { connectDB } from '../../../lib/db';
// import { verifyToken } from '../../../lib/auth';

// export async function GET(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const updates = await DailyUpdate.find().populate('user project');
//     return NextResponse.json(updates);
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function POST(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     const { content, project } = await request.json();
//     const update = new DailyUpdate({ content, project, user: decoded.userId });
//     await update.save();
//     return NextResponse.json(update, { status: 201 });
//   } catch (error) {
//     return NextResponse.json({ error: error.message }, { status: 400 });
//   }
// }

// export async function PUT(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     const { updateId, content } = await request.json();
//     const update = await DailyUpdate.findById(updateId);
//     if (!update) return NextResponse.json({ error: 'Update not found' }, { status: 404 });
//     if (update.user.toString() !== decoded.userId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     update.content = content || update.content;
//     await update.save();
//     return NextResponse.json(update);
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function DELETE(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     const { updateId } = await request.json();
//     const update = await DailyUpdate.findById(updateId);
//     if (!update) return NextResponse.json({ error: 'Update not found' }, { status: 404 });
//     if (update.user.toString() !== decoded.userId && decoded.role !== 'admin') {
//       return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
//     }

//     await update.deleteOne();
//     return NextResponse.json({ message: 'Update deleted' });
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }













import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import DailyUpdate from '@/lib/models/DailyUpdate';
import { verifyToken } from '@/lib/auth-middleware';

// GET all daily updates
export async function GET(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const updates = await DailyUpdate.find()
      .populate('user', 'name email')
      .populate('project', 'name')
      .sort({ createdAt: -1 });
    
    // Transform data to match expected format
    const formattedUpdates = updates.map(update => ({
      _id: update._id,
      update: update.update,
      priority: update.priority,
      memberId: update.memberId?._id,
      memberName: update.memberId?.name,
      projectId: update.projectId?._id,
      projectName: update.projectId?.name,
      createdAt: update.createdAt
    }));
    
    return NextResponse.json(formattedUpdates);
  } catch (error) {
    console.error('Error fetching daily updates:', error);
    return NextResponse.json({ error: 'Failed to fetch daily updates' }, { status: 500 });
  }
}

// POST create new daily update
export async function POST(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const body = await request.json();
    const dailyUpdate = await DailyUpdate.create(body);
    
    // Populate and return formatted data
    await dailyUpdate.populate('user', 'name email');
    await dailyUpdate.populate('project', 'name');
    
    const formatted = {
      _id: dailyUpdate._id,
      update: dailyUpdate.update,
      priority: dailyUpdate.priority,
      memberId: dailyUpdate.memberId?._id,
      memberName: dailyUpdate.memberId?.name,
      projectId: dailyUpdate.projectId?._id,
      projectName: dailyUpdate.projectId?.name,
      createdAt: dailyUpdate.createdAt
    };
    
    return NextResponse.json(formatted, { status: 201 });
  } catch (error) {
    console.error('Error creating daily update:', error);
    return NextResponse.json({ error: 'Failed to create daily update' }, { status: 500 });
  }
}