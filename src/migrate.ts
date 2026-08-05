import { migrate } from "drizzle-orm/node-postgres/migrator"
import { db } from "./db/index"
import path from "path"

migrate(db, { migrationsFolder: path.resolve("drizzle") })
  .then(() => {
    console.log("Migrations completed")
    process.exit(0)
  })
  .catch((err) => {
    console.error("Error occurred while migrating:", err)
    process.exit(1)
  })
