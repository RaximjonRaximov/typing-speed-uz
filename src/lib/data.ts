import { prisma } from './prisma';
import { Prisma, TextCategory } from '@prisma/client';

export function getTexts({ category, active }: { category?: TextCategory; active?: boolean } = {}) {
  const where: Prisma.TextWhereInput = {};
  if (category) where.category = category;
  if (typeof active === 'boolean') where.active = active;
  return prisma.text.findMany({
    where,
    orderBy: [{ category: 'asc' }, { createdAt: 'desc' }],
  });
}

export function getActiveText(id?: string) {
  if (id) {
    return prisma.text.findFirst({
      where: { id, active: true },
    });
  }
  return prisma.text.findFirst({
    where: { active: true },
    orderBy: { createdAt: 'asc' },
  });
}

export function getTextById(id: string) {
  return prisma.text.findUnique({ where: { id } });
}

export function getCategories() {
  return Object.values(TextCategory);
}

export function getLeaderboard({ category, limit = 50 }: { category?: TextCategory; limit?: number } = {}) {
  const where: Prisma.ScoreWhereInput = {};
  if (category) {
    where.text = { category };
  }
  return prisma.score.findMany({
    where,
    orderBy: [{ wpm: 'desc' }, { accuracy: 'desc' }],
    take: limit,
    include: { text: { select: { title: true, category: true } } },
  });
}

export function getStats() {
  return Promise.all([
    prisma.text.count({ where: { active: true } }),
    prisma.score.count(),
    prisma.score.aggregate({ _avg: { wpm: true, accuracy: true } }),
    prisma.score.aggregate({ _max: { wpm: true } }),
  ]);
}

export function getRecentScores(limit = 10) {
  return prisma.score.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: { text: { select: { title: true, category: true } } },
  });
}
