import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');

  if (!q || q.length < 1) {
    return NextResponse.json({ suggestions: [] });
  }

  const suggestions = await prisma.user.findMany({
    where: {
      username: {
        startsWith: q,
      },
    },
    select: {
      username: true,
    },
    take: 5,
  });

  const usernames = suggestions.map((user) => user.username);
  return NextResponse.json({ suggestions: usernames });
}