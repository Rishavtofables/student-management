import db from "@/lib/db";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM students");
  return Response.json(rows);
}


export async function POST(req) {
  const { name, course } = await req.json();
  await db.query(
    "INSERT INTO students (name, course) VALUES (?, ?)",
    [name, course]
  );
  return Response.json({ success: true });
}
