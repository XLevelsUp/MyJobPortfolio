import { NextResponse } from 'next/server';

/**
 * Resume parser proxy route.
 * Forwards multipart resume uploads to the Python resume parser service
 * running at RESUME_PARSER_URL.
 */
export async function POST(request: Request) {
  const parserUrl = process.env.RESUME_PARSER_URL;
  if (!parserUrl) {
    return NextResponse.json(
      { error: 'Resume parser service not configured' },
      { status: 503 }
    );
  }

  const formData = await request.formData();

  const response = await fetch(`${parserUrl}/parse`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: 'Resume parser service error' },
      { status: response.status }
    );
  }

  const data = await response.json();
  return NextResponse.json(data);
}
