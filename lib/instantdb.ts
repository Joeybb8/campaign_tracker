import { init, id } from "@instantdb/react";

// Initialize InstantDB with your app ID
// You'll need to replace this with your actual InstantDB app ID
const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID || "REPLACE_WITH_YOUR_APP_ID";

// Initialize and export the db instance
export const db = init({ appId: APP_ID });

// Export auth utilities
export const { useAuth } = db;

// Export id generator
export { id };
