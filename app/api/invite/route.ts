import { NextResponse } from "next/server"
import db from '../../../db'
import { guestsTable } from "@/schema"

export async function POST (request: Request) {
  console.log('invite route triggered')

  const body = await request.json()
  console.log('body', body)

  await db.insert(guestsTable).values({ name: body.guest })

  return NextResponse.json({ ok: true })
}