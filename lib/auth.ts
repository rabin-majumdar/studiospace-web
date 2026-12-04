import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { attachDatabasePool } from "@vercel/functions";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Missing environment variable: MONGODB_URI");

const globalForMongo = globalThis as unknown as { studiospaceMongo?: MongoClient };

if (!globalForMongo.studiospaceMongo) {
    const client = new MongoClient(uri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
    });

    if (process.env.VERCEL) attachDatabasePool(client);

    let resetting = false;
    client.on("topologyClosed", () => {
        if (resetting) return;
        resetting = true;
        client
            .close()
            .catch(() => undefined)
            .finally(() => {
                resetting = false;
            });
    });

    globalForMongo.studiospaceMongo = client;
}

const db = globalForMongo.studiospaceMongo.db(process.env.MONGODB_DB_NAME || "studioSpace-db");

export const auth = betterAuth({
    database: mongodbAdapter(db),
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
});