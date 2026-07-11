import { db } from "@/lib/db";

export type UserSummary = {
  id: string;
  email: string | null;
  name: string | null;
};

export const getUserByEmail = async (email: string) => {
  try {
    const user = await db.user.findUnique({ where: { email } });

    return user;
  } catch {
    return null;
  }
};

export const getUserById = async (
  id: string
): Promise<UserSummary | null> => {
  try {
    const user = await db.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true },
    });

    return user;
  } catch {
    return null;
  }
};
