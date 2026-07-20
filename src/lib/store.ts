import { promises as fs } from "fs";
import path from "path";
import type {
  Booking,
  IntakeForm,
  Message,
  Reflection,
  User,
  EmailNotification,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // directory exists
  }
}

async function readJson<T>(filename: string, fallback: T): Promise<T> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(filename: string, data: T): Promise<void> {
  await ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

export const store = {
  bookings: {
    getAll: () => readJson<Booking[]>("bookings.json", []),
    save: (bookings: Booking[]) => writeJson("bookings.json", bookings),
  },
  intakes: {
    getAll: () => readJson<IntakeForm[]>("intakes.json", []),
    save: (intakes: IntakeForm[]) => writeJson("intakes.json", intakes),
  },
  messages: {
    getAll: () => readJson<Message[]>("messages.json", []),
    save: (messages: Message[]) => writeJson("messages.json", messages),
  },
  reflections: {
    getAll: () => readJson<Reflection[]>("reflections.json", getDefaultReflections()),
    save: (reflections: Reflection[]) => writeJson("reflections.json", reflections),
  },
  users: {
    getAll: () => readJson<User[]>("users.json", getDefaultUsers()),
    save: (users: User[]) => writeJson("users.json", users),
  },
  emails: {
    getAll: () => readJson<EmailNotification[]>("emails.json", []),
    save: (emails: EmailNotification[]) => writeJson("emails.json", emails),
  },
};

function getDefaultUsers(): User[] {
  return [
    {
      id: "therapist-1",
      email: "yasashree@avalokanam.com",
      password: "therapist123",
      name: "W. Yasashree",
      role: "therapist",
      createdAt: new Date().toISOString(),
      accountStatus: "active",
    },
    {
      id: "therapist-demo",
      email: "dr.sarah@avalokanam.com",
      password: "therapist123",
      name: "W. Yasashree (Demo)",
      role: "therapist",
      createdAt: new Date().toISOString(),
      accountStatus: "active",
    },
  ];
}

function getDefaultReflections(): Reflection[] {
  return [
    {
      id: "ref-1",
      authorId: "therapist-1",
      authorName: "W. Yasashree",
      authorRole: "therapist",
      title: "On Holding Space",
      content:
        "Healing is not linear. Some days you'll feel like you're moving forward, and other days you'll feel like you're standing still. Both are part of the journey. What matters is that you keep showing up for yourself — gently, patiently, without judgment.",
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
    {
      id: "ref-2",
      authorId: "therapist-1",
      authorName: "W. Yasashree",
      authorRole: "therapist",
      title: "A Letter on Self-Compassion",
      content:
        "Dear friend, you would never speak to someone you love the way you sometimes speak to yourself. Today, I invite you to try something different. When that critical voice appears, pause. Place your hand on your heart. And whisper: 'I am doing my best, and that is enough.'",
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    },
    {
      id: "ref-3",
      authorId: "therapist-1",
      authorName: "W. Yasashree",
      authorRole: "therapist",
      title: "The Courage to Begin",
      content:
        "Seeking help is not a sign of weakness — it is one of the bravest things you can do. Every person who walks through my door carries a story worth hearing. Your story matters. Your pain is valid. And you don't have to carry it alone.",
      createdAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    },
  ];
}
