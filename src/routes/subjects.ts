import express from "express"
import { departments, subjects } from "../db/schema/app"
import { and, eq, getTableColumns, ilike, or, sql } from "drizzle-orm"
//import { setTimeout } from "node:timers/promises"
import { db } from "../db"
const router = express.Router()
router.get("/", async (req, res) => {
  const { search, department, page = 1, limit = 10 } = req.query
  //console.log(search)
  const currentPage = Math.max(1, parseInt(String(page), 10) || 1)
  const limitPerPage = Math.max(parseInt(String(limit), 10) || 10, 100)
  const offset = (currentPage - 1) * limitPerPage
  const filterConditions = []
  //if search query exists,filter by subject name or code using ilike for case-insensitive search
  if (search) {
    const searchPattern = `%${String(search).replace(/[%_]/g, "\\$&")}%`
    filterConditions.push(
      or(
        ilike(subjects.name, searchPattern),
        ilike(subjects.code, searchPattern),
      ),
    )
  }
  //if department filter exists,filter by deparment name
  if (department) {
    const deptPattern = `%${String(department).replace(/[%_]/g, "\\$&")}%`
    filterConditions.push(ilike(departments.name, deptPattern))
  }
  //Combine all filter conditions using 'and' operator
  const whereClause =
    filterConditions.length > 0 ? and(...filterConditions) : undefined

  const countResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(subjects)
    .leftJoin(departments, eq(subjects.departmentId, departments.id))
    .where(whereClause)
  const totalCount = countResult[0]?.count ?? 0
  const totalPages = Math.ceil(totalCount / limitPerPage)
  const subjectsList = await db
    .select({
      ...getTableColumns(subjects),
      department: { ...getTableColumns(departments) },
    })
    .from(subjects)
    .leftJoin(departments, eq(subjects.departmentId, departments.id))
    .where(whereClause)
    .offset(offset)
    .limit(limitPerPage)
  //await setTimeout(3000)
  res.status(200).json({
    data: subjectsList,
    pagination: {
      page: currentPage,
      limit: limitPerPage,
      total: totalCount,
      totalPages: totalPages,
    },
  })
})
export default router
