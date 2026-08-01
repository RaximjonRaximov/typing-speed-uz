'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { prisma } from './prisma';
import { TextCategory } from '@prisma/client';
import { z } from 'zod';

const textSchema = z.object({
  title: z.string().min(2, 'Sarlavha kamida 2 ta belgi'),
  content: z.string().min(10, 'Matn kamida 10 ta belgi'),
  category: z.enum(['EASY', 'MEDIUM', 'HARD', 'CODING']),
  active: z.coerce.boolean(),
});

export async function createText(formData: FormData) {
  const parsed = textSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    category: formData.get('category'),
    active: formData.get('active'),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.text.create({
    data: { ...parsed.data, category: parsed.data.category as TextCategory },
  });
  revalidatePath('/dashboard');
  revalidatePath('/');
  redirect('/dashboard');
}

export async function updateText(id: string, formData: FormData) {
  const parsed = textSchema.safeParse({
    title: formData.get('title'),
    content: formData.get('content'),
    category: formData.get('category'),
    active: formData.get('active'),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  await prisma.text.update({
    where: { id },
    data: { ...parsed.data, category: parsed.data.category as TextCategory },
  });
  revalidatePath('/dashboard');
  revalidatePath('/');
  redirect('/dashboard');
}

export async function deleteText(id: string) {
  await prisma.score.deleteMany({ where: { textId: id } });
  await prisma.text.delete({ where: { id } });
  revalidatePath('/dashboard');
  revalidatePath('/');
}

const scoreSchema = z.object({
  nickname: z.string().min(2, 'Ism kamida 2 ta belgi').max(30, 'Ism 30 belgidan oshmasin'),
  wpm: z.coerce.number().int().min(1),
  accuracy: z.coerce.number().min(0).max(100),
  cpm: z.coerce.number().int().min(1),
  errors: z.coerce.number().int().min(0),
  duration: z.coerce.number().int().min(1),
  textId: z.string().min(1),
});

export async function saveScore(formData: FormData) {
  const parsed = scoreSchema.safeParse({
    nickname: formData.get('nickname'),
    wpm: formData.get('wpm'),
    accuracy: formData.get('accuracy'),
    cpm: formData.get('cpm'),
    errors: formData.get('errors'),
    duration: formData.get('duration'),
    textId: formData.get('textId'),
  });
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }
  const score = await prisma.score.create({
    data: {
      nickname: parsed.data.nickname,
      wpm: parsed.data.wpm,
      accuracy: parsed.data.accuracy,
      cpm: parsed.data.cpm,
      errors: parsed.data.errors,
      duration: parsed.data.duration,
      textId: parsed.data.textId,
    },
  });
  revalidatePath('/leaderboard');
  return { success: true, id: score.id };
}
