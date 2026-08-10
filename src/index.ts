import express from "express"
import subjectsRouter from "./routes/subjects"
import cors from "cors"
import securityMiddleware from "./middleware/security"
import { toNodeHandler } from "better-auth/node"
import { auth } from "./lib/auth"
const app = express()
const port = 8000
if (!process.env.FRONTEND_URL)
  throw new Error("FRONTEND_URL is not defined in the environment variables")
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
)

app.all("/api/auth/{*splat}", toNodeHandler(auth))

app.use(express.json())
//app.use(securityMiddleware)

app.use("/api/subjects", subjectsRouter)

app.get("/", (_req, res) => {
  res.send("Hello from Express in TypeScript!")
})

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`)
})
