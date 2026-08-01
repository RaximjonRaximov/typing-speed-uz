# Typing Speed Uz

Qo'lda yozilgan, Next.js 14 + Prisma + PostgreSQL + NextAuth asosidagi tez yozish (typing speed test) ilovasi. Foydalanuvchilar matnni ko'chirib, WPM/CPM/aniqlik/xatolarni real vaqtda ko'rishadi. Natijalar leaderboard'ga saqlanadi va admin panel orqali matnlar boshqariladi.

## Xususiyatlar

- Matnni real vaqtda yozish: belgi-belgi tekshiruv, aniqlik, WPM, CPM
- Kategoriyalar: oson, o'rtacha, qiyin, kod
- Vaqt davomi: 30/60/120 soniya yoki matn tugaguncha
- Leaderboard va so'nggi natijalar
- Admin panel: matnlar CRUD, faol/nofaol
- NextAuth credentials bilan auth
- Responsive Tailwind CSS UI

## O'rnatish

```bash
cp .env.example .env
pnpm install
pnpm db:push
pnpm db:seed
pnpm build
pnpm start
```

## Demo login

- Admin: `admin@typing.uz / admin123`
- Demo user: `demo@typing.uz / demo123`

## Ko'rsatmalar

Test sahifasida matnni nusxalashni boshlang, `Esc` tozalaydi. Natijangizni leaderboard uchun taxallus bilan saqlang.
