import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nom, email, telephone, service, message } = body;

    // Server-side validation
    if (!nom || !email || !message) {
      return NextResponse.json(
        { error: 'Les champs nom, email et message sont obligatoires.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Veuillez entrer une adresse email valide.' },
        { status: 400 }
      );
    }

    if (nom.length > 200 || email.length > 200 || message.length > 5000) {
      return NextResponse.json(
        { error: 'Certaines données dépassent la taille autorisée.' },
        { status: 400 }
      );
    }

    // Store in database
    const contactMessage = await db.contactMessage.create({
      data: {
        nom: nom.trim(),
        email: email.trim().toLowerCase(),
        telephone: telephone?.trim() || null,
        service: service?.trim() || null,
        message: message.trim(),
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Message envoyé avec succès.',
        id: contactMessage.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Une erreur serveur est survenue. Veuillez réessayer.' },
      { status: 500 }
    );
  }
}
