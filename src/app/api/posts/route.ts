import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";

// GET - fetch all posts for logged in user
export async function GET() {
  const session = await getServerSession();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  // Auto publish posts whose scheduled time has passed
  await prisma.post.updateMany({
    where: {
      userId: user.id,
      status: "Scheduled",
      scheduledAt: { lte: new Date() },
    },
    data: {
      status: "Published",
      publishedAt: new Date(),
    },
  });

  // Generate analytics for newly published posts
  const publishedPostsWithoutAnalytics = await prisma.post.findMany({
    where: {
      userId: user.id,
      status: "Published",
      analytics: null,
    },
  });

  for (const post of publishedPostsWithoutAnalytics) {
    await prisma.analytics.create({
      data: {
        postId: post.id,
        impressions: Math.floor(Math.random() * 10000) + 100,
        likes: Math.floor(Math.random() * 500) + 10,
        comments: Math.floor(Math.random() * 100) + 1,
        clicks: Math.floor(Math.random() * 300) + 5,
      },
    });
  }

  const posts = await prisma.post.findMany({
    where: { userId: user.id },
    include: { analytics: true },
    orderBy: { scheduledAt: "asc" },
  });

  return NextResponse.json(posts);
}

// POST - create a new post
export async function POST(request: Request) {
  const session = await getServerSession();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const { platform, caption, scheduledAt, status, imageUrl, hashtags, notes } =
    await request.json();

  if (!platform || !caption || !scheduledAt) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const post = await prisma.post.create({
    data: {
      userId: user.id,
      platform,
      caption,
      scheduledAt: new Date(scheduledAt),
      status: status || "Draft",
      imageUrl,
      hashtags,
      notes,
    },
  });

  return NextResponse.json(post, { status: 201 });
}