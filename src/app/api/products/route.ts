import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import fs from 'fs/promises';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const name = data.get('name') as string;
    const price = parseFloat(data.get('price') as string);
    const category = data.get('category') as string;
    const description = data.get('description') as string;
    const file = data.get('image') as File;

    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = path.join(process.cwd(), 'public/uploads');
    await fs.mkdir(uploadDir, { recursive: true });
    
    const fileName = `${Date.now()}-${file.name}`;
    await fs.writeFile(path.join(uploadDir, fileName), buffer);

    const product = await prisma.product.create({
      data: { name, price, category, description, image: `/uploads/${fileName}` }
    });

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: "Failed to upload" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  const product = await prisma.product.findUnique({ where: { id } });
  if (product) {
    const filePath = path.join(process.cwd(), 'public', product.image);
    await fs.unlink(filePath).catch(() => {});
    await prisma.product.delete({ where: { id } });
  }
  return NextResponse.json({ success: true });
}