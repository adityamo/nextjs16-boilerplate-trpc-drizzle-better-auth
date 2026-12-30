import "dotenv/config"; // Wajib kalau digunakan di CLI juga

import * as schema from "./schema";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

const client = postgres(process.env.DATABASE_URL!);
export const db = drizzle(client, { schema });
