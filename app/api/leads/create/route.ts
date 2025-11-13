import { NextResponse } from "next/server"
import { getSheetsClient, SHEET_ID } from "@/lib/sheets"

export async function POST(req: Request) {
  const body = await req.json()
  const now = new Date().toISOString()
  const id = "L" + Math.random().toString(36).slice(2, 8).toUpperCase()

  // Google Sheets kolommen:
  // A: id
  // B: datetime
  // C: name
  // D: phone
  // E: automerk   <-- toegevoegd
  // F: problem
  // G: extra
  // H: status
  // I: notes (leeg)

  const row = [
    id,
    now,
    body.name || "",
    body.phone || "",
    body.automerk || "",   // <-- nieuw
    body.problem || "",
    body.extra || "",
    body.status || "F",
    ""
  ]

  const sheets = await getSheetsClient()

  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: "Sheet1!A:F", // <-- aangepast (A t/m I)
    valueInputOption: "RAW",
    requestBody: { values: [row] },
  })

  return NextResponse.json({ ok: true, id })
}
