import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET() {
  try {
    const baseDir = process.cwd()
    const roteiroDir = path.join(baseDir, 'roteiro')
    
    if (!fs.existsSync(roteiroDir)) {
      return NextResponse.json({ success: true, templates: [] })
    }

    const files = await fs.promises.readdir(roteiroDir)
    const jsonFiles = files.filter(f => f.endsWith('.json'))

    const templates = await Promise.all(
      jsonFiles.map(async (filename) => {
        const filePath = path.join(roteiroDir, filename)
        const fileContent = await fs.promises.readFile(filePath, 'utf-8')
        return {
          filename,
          content: JSON.parse(fileContent)
        }
      })
    )

    return NextResponse.json({ success: true, templates })
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: `Erro ao listar roteiros: ${error.message}` },
      { status: 500 }
    )
  }
}
