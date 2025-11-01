// import { NextResponse } from 'next/server';
// import Team from '../../../lib/models/Team';
// import { connectDB } from '../../../lib/db';
// import { verifyToken } from '../../../lib/auth';

// export async function GET(request) {
//   await connectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const teams = await Team.find().populate('members');
//     return NextResponse.json(teams);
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
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const { name, members, permissions } = await request.json();
//     const team = new Team({ name, members, permissions });
//     await team.save();
//     return NextResponse.json(team, { status: 201 });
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
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const { teamId, name, members, permissions } = await request.json();
//     const team = await Team.findById(teamId);
//     if (!team) return NextResponse.json({ error: 'Team not found' }, { status: 404 });

//     team.name = name || team.name;
//     team.members = members || team.members;
//     team.permissions = permissions || team.permissions;
//     await team.save();
//     return NextResponse.json(team);
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }

// export async function DELETE(request) {
//   await connnectDB();
//   const token = request.headers.get('authorization')?.split(' ')[1];
//   if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

//   try {
//     const decoded = verifyToken(token);
//     if (decoded.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

//     const { teamId } = await request.json();
//     const team = await Team.findByIdAndDelete(teamId);
//     if (!team) return NextResponse.json({ error: 'Team not found' }, { status: 404 });

//     return NextResponse.json({ message: 'Team deleted' });
//   } catch (error) {
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }






// ============================================
// FILE 1: /app/api/teams/route.js (REPLACE EXISTING)
// ============================================
// ============================================
// FILE 1: /app/api/teams/route.js (REPLACE EXISTING)
// ============================================
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import Team from '@/lib/models/Team';
import { verifyToken } from '@/lib/auth-middleware';

// GET all teams
export async function GET(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  try {
    await connectDB();
    const teams = await Team.find().populate('members', 'name email role');
    return NextResponse.json(teams);
  } catch (error) {
    console.error('Error fetching teams:', error);
    return NextResponse.json({ error: 'Failed to fetch teams' }, { status: 500 });
  }
}

// POST create new team
export async function POST(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin can create teams
  if (auth.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized. Only admins can create teams' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    const team = await Team.create({
      name: body.name,
      members: body.members || [],
    });
    
    await team.populate('members', 'name email role');
    
    return NextResponse.json(team, { status: 201 });
  } catch (error) {
    console.error('Error creating team:', error);
    return NextResponse.json({ error: 'Failed to create team' }, { status: 500 });
  }
}

// PUT update existing team
export async function PUT(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin can update teams
  if (auth.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized. Only admins can update teams' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    if (!body._id) {
      return NextResponse.json({ error: 'Team ID is required' }, { status: 400 });
    }

    const updatedTeam = await Team.findByIdAndUpdate(
      body._id,
      {
        name: body.name,
        members: body.members || [],
      },
      { new: true, runValidators: true }
    ).populate('members', 'name email role');

    if (!updatedTeam) {
      return NextResponse.json({ error: 'Team not found' }, { status: 404 });
    }

    return NextResponse.json(updatedTeam);
  } catch (error) {
    console.error('Error updating team:', error);
    return NextResponse.json({ error: 'Failed to update team' }, { status: 500 });
  }
}

// DELETE remove team
export async function DELETE(request) {
  const auth = verifyToken(request);
  if (auth.error) return auth.error;

  // Only admin can delete teams
  if (auth.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized. Only admins can delete teams' }, { status: 403 });
  }

  try {
    await connectDB();
    const body = await request.json();
    
    if (!body._id) {
      return NextResponse.json({ error: 'Team ID is required' }, { status: 400 });
    }

    const deletedTeam = await Team.findByIdAndDelete(body._id);
    
    if (!deletedTeam) {
      return NextResponse.json({ error: 'Team not found' }, { status: 404 });
    }

    return NextResponse.json({ 
      message: 'Team deleted successfully',
      deletedTeam: {
        _id: deletedTeam._id,
        name: deletedTeam.name
      }
    });
  } catch (error) {
    console.error('Error deleting team:', error);
    return NextResponse.json({ error: 'Failed to delete team' }, { status: 500 });
  }
}


// ============================================
// FILE 2: /lib/api.js (ADD THESE FUNCTIONS AT THE END)
// ============================================

// Team APIs
export const createTeam = async (token, teamData) => {
  return apiCall('/teams', {
    method: 'POST',
    body: JSON.stringify(teamData),
  });
};

export const updateTeam = async (token, teamId, teamData) => {
  return apiCall('/teams', {
    method: 'PUT',
    body: JSON.stringify(teamData), // teamData should include _id
  });
};

export const deleteTeam = async (token, teamId) => {
  return apiCall('/teams', {
    method: 'DELETE',
    body: JSON.stringify({ _id: teamId }),
  });
};