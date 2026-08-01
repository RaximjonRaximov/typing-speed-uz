import { PrismaClient, Role, TextCategory } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const texts = [
  {
    title: "Oson – O'zbek milliy matn",
    content: "Quyosh nurlari erta tongda yarqib, gilamchining kolgai osilgan gulzor bog'ga tushdi.",
    category: TextCategory.EASY,
  },
  {
    title: "O'rtacha – Tabiiy manzara",
    content: "Tog'lar qor bilan qoplangan va daryolar toza suv oqizib, yashil vodiyning go'zalligini oshiradi.",
    category: TextCategory.MEDIUM,
  },
  {
    title: "Qiyin – Ilim va texnologiya",
    content: "Sun'iy intellekt algoritmlari katta ma'lumotlar to'plamidan namunalar o'rganib, murakkab muammolarni yechishga yordam beradi.",
    category: TextCategory.HARD,
  },
  {
    title: "Kod – JavaScript",
    content: "const sum = (a, b) => { return a + b; }; console.log(sum(3, 5));",
    category: TextCategory.CODING,
  },
  {
    title: "Kod – Python",
    content: "def greet(name):\n    return f'Salom, {name}!'\n\nprint(greet('Dunyo'))",
    category: TextCategory.CODING,
  },
  {
    title: "Oson – Kunlik hayot",
    content: "Ertalabki choy va nonushta bilan yangi kunni uyg'onish shirin tuyuladi.",
    category: TextCategory.EASY,
  },
  {
    title: "O'rtacha – Sayohat",
    content: "Poyezd derazasidan cho'lpib o'tgan dala va qishloqlar sayohatchining ko'nglini to'lqillatdi.",
    category: TextCategory.MEDIUM,
  },
  {
    title: "Qiyin – Iqtisod",
    content: "Inflyatsiya pulning sotib olish qobiliyatini pasaytiradi va uzoq muddatli investitsiyalarni rejalashtirishda ehtiyotkorlikni talab qiladi.",
    category: TextCategory.HARD,
  },
];

async function main() {
  await prisma.score.deleteMany();
  await prisma.text.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('demo123', 10);

  await prisma.user.createMany({
    data: [
      { name: 'Admin', email: 'admin@typing.uz', password: adminPassword, role: Role.ADMIN },
      { name: 'Demo User', email: 'demo@typing.uz', password: userPassword, role: Role.USER },
    ],
  });

  for (const t of texts) {
    const text = await prisma.text.create({ data: t });
    const count = 5 + Math.floor(Math.random() * 15);
    const scores = Array.from({ length: count }).map(() => {
      const accuracy = +(70 + Math.random() * 29).toFixed(2);
      const wpm = Math.floor(30 + Math.random() * 90);
      const cpm = Math.floor(wpm * (4 + Math.random()));
      const errors = Math.floor(Math.random() * 15);
      return {
        nickname: ['TezYozuvchi', 'Qalamoq', 'TipMaster', 'KlaviaturaQahramoni', 'Strelka'][Math.floor(Math.random() * 5)],
        wpm,
        accuracy,
        cpm,
        errors,
        duration: [30, 60, 120][Math.floor(Math.random() * 3)],
        textId: text.id,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000),
      };
    });
    await prisma.score.createMany({ data: scores });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
