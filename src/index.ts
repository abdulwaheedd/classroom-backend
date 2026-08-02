import express from "express"

const app = express()
const port = 8000

app.use(express.json())

app.get("/", (_req, res) => {
  res.send("Hello from Express in TypeScript!")
})

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`)
})
