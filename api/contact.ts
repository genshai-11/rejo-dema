import { handleContactPost } from './_contactService';

export async function POST(request: Request): Promise<Response> {
  return handleContactPost(request);
}
