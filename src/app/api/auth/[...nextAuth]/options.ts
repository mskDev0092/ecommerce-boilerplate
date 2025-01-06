import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "../../../lib/mongodb";
import UserModel from "../../../models/User";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  // Providers
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        identifier: {
          label: "Email or Username",
          type: "text",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials: any): Promise<any> {
        await dbConnect();

        try {
          // Find the user by email or username
          const user = await UserModel.findOne({
            $or: [
              { email: credentials.identifier },
              { username: credentials.identifier },
            ],
          });

          // If user doesn't exist
          if (!user) {
            throw new Error("No user found with this email or username.");
          }

          // If user is not verified
          if (!user.isVerified) {
            throw new Error("User is not verified yet.");
          }

          // Compare password with hashed password
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          // If password is incorrect
          if (!isPasswordCorrect) {
            throw new Error("Incorrect password.");
          }

          // Return sanitized user object
          return {
            id: user._id.toString(),
            email: user.email,
            username: user.username,
            isVerified: user.isVerified,
          };
        } catch (err: any) {
          console.error("Authorization error:", err.message);
          throw new Error(
            "Authorization failed. Please check your credentials."
          );
        }
      },
    }),
  ],

  // Callbacks
  callbacks: {
    // JWT callback: Store user data in the JWT token
    async jwt({ token, user }) {
      if (user) {
        token._id = user.id;
        token.username = user.username;
        token.isVerified = user.isVerified;
      }
      return token;
    },
    // Session callback: Update session object with user data from token
    async session({ session, token }) {
      if (token) {
        session.user = {
          _id: token._id as string,
          email: session.user.email, // Keep email from the session
          username: token.username,
          isVerified: token.isVerified,
        };
      }
      return session;
    },
  },

  // Pages
  pages: {
    signIn: "/sign-in", // Custom sign-in page URL
  },

  // Session Configuration
  session: {
    strategy: "jwt", // Use JWT-based session
  },

  // Debugging
  debug: process.env.NODE_ENV === "development", // Enable debug logs during development

  // Secret for JWT signing
  secret: process.env.NEXTAUTH_SECRET || "nullvoid", // Make sure to set a secret for production
};

export default NextAuth(authOptions);
