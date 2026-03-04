import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";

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

  const posts = await prisma.post.findMany({
    where: { userId: user.id },
    include: { analytics: true },
    orderBy: { scheduledAt: "desc" },
  });

  const publishedPosts = posts.filter((p) => p.status === "Published");
  const scheduledPosts = posts.filter((p) => p.status === "Scheduled");
  const draftPosts = posts.filter((p) => p.status === "Draft");

  const totalImpressions = publishedPosts.reduce(
    (sum, p) => sum + (p.analytics?.impressions || 0),
    0
  );

  const totalLikes = publishedPosts.reduce(
    (sum, p) => sum + (p.analytics?.likes || 0),
    0
  );

  const totalComments = publishedPosts.reduce(
    (sum, p) => sum + (p.analytics?.comments || 0),
    0
  );

  const totalClicks = publishedPosts.reduce(
    (sum, p) => sum + (p.analytics?.clicks || 0),
    0
  );

  const engagementRate =
    totalImpressions > 0
      ? (((totalLikes + totalComments + totalClicks) / totalImpressions) * 100).toFixed(2)
      : "0.00";

  const bestPost = publishedPosts.reduce(
    (best, post) => {
      const score =
        (post.analytics?.impressions || 0) +
        (post.analytics?.likes || 0) * 10 +
        (post.analytics?.comments || 0) * 20 +
        (post.analytics?.clicks || 0) * 5;
      const bestScore =
        (best?.analytics?.impressions || 0) +
        (best?.analytics?.likes || 0) * 10 +
        (best?.analytics?.comments || 0) * 20 +
        (best?.analytics?.clicks || 0) * 5;
      return score > bestScore ? post : best;
    },
    publishedPosts[0] || null
  );

  return NextResponse.json({
    totalPosts: posts.length,
    publishedPosts: publishedPosts.length,
    scheduledPosts: scheduledPosts.length,
    draftPosts: draftPosts.length,
    totalImpressions,
    totalLikes,
    totalComments,
    totalClicks,
    engagementRate,
    bestPost,
    recentPosts: publishedPosts.slice(0, 5),
  });
}