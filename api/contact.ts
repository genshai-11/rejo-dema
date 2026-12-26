import { handleContactPost } from './_contactService.js';

export async function POST(request: Request): Promise<Response> {
  return handleContactPost(request);
}
