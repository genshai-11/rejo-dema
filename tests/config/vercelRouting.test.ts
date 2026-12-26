import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { contactNotificationConfig } from '../../contact.config';

interface VercelRewrite {
  source: string;
  destination: string;
}

interface VercelConfig {
  rewrites?: VercelRewrite[];
}

describe('Vercel routing and contact configuration', () => {
  it('routes SPA paths to / without capturing /api/* endpoints', () => {
    const vercelJsonPath = path.resolve(process.cwd(), 'vercel.json');
    const vercelConfig = JSON.parse(
      fs.readFileSync(vercelJsonPath, 'utf-8'),
    ) as VercelConfig;

    expect(Array.isArray(vercelConfig.rewrites)).toBe(true);
    const spaRewrite = vercelConfig.rewrites?.find((r) => r.destination === '/');
    expect(spaRewrite).toBeDefined();

    const pattern = new RegExp(`^${spaRewrite!.source}$`);

    expect(pattern.test('/')).toBe(true);
    expect(pattern.test('/contact')).toBe(true);
    expect(pattern.test('/products/heal-cream')).toBe(true);

    expect(pattern.test('/api/contact')).toBe(false);
    expect(pattern.test('/api/health')).toBe(false);
  });

  it('defines expected default sender and recipients in contact.config.ts', () => {
    expect(contactNotificationConfig.from).toBe('onboarding@resend.dev');
    expect(contactNotificationConfig.recipients).toEqual([
      'jolly@kbitassociation.com',
      'le.ntmkh@gmail.com',
    ]);
  });
});
