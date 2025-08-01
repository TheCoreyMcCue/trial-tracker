import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

import User from "../../../models/User";
import { connectToDatabase } from "../../../lib/mongo";

import type { Session } from "next-auth";
import type { JWT } from "next-auth/jwt";

// Extend the Session type to include user.id
declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      id: string;
    };
  }
}

export const authOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  callbacks: {
    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.id = token.sub as string;
      }
      return session;
    },

    async signIn({ user }: any) {
      console.log("👀 Attempting to connect to Mongo...");
      await connectToDatabase();
      console.log("✅ Connected. Calling User.findOne...");

      const existingUser = await User.findOne({ githubId: user.id });
      console.log("📄 existingUser:", existingUser);

      if (!existingUser) {
        console.log("👤 Creating new user...");
        await User.create({
          githubId: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        });
      }

      return true;
    },
  },
};

export default NextAuth(authOptions);
