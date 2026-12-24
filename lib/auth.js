import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";

// Vercel এ বারবার নতুন সংযোগ না বানিয়ে একটাই ধরে রাখা
const globalForMongo = globalThis;
if (!globalForMongo._pizzahubMongoClient) {
  globalForMongo._pizzahubMongoClient = new MongoClient(process.env.MONGODB_URI, {
    maxPoolSize: 5,
    serverSelectionTimeoutMS: 10000,
  });
}
const client = globalForMongo._pizzahubMongoClient;
const db = client.db("pizzahub");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: [process.env.BETTER_AUTH_URL],

  // ⚠ এখানে { client } দেওয়া নেই: transaction বন্ধ, serverless এ নিরাপদ
  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  user: {
    modelName: "users",
    additionalFields: {
      role: { type: "string", required: false, defaultValue: "customer" },
      isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
      businessName: { type: "string", required: false },
      subscriptionPlan: { type: "string", required: false, defaultValue: "free", input: false },
      subscriptionExpiresAt: { type: "date", required: false, input: false },
    },
  },

  databaseHooks: {
    user: {
      create: {
        // নতুন ইউজার: admin role কিছুতেই নয়
        before: async (user) => {
          const role = user.role === "vendor" ? "vendor" : "customer";
          return { data: { ...user, role } };
        },
      },
      update: {
        // প্রোফাইল আপডেটে role/subscription বদলানো যাবে না
        before: async (user) => {
          const { role, isBlocked, subscriptionPlan, subscriptionExpiresAt, ...safeData } = user;
          return { data: safeData };
        },
      },
    },
  },

  plugins: [jwt(), nextCookies()],
});