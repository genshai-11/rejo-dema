export interface ContactNotificationConfig {
  from: string;
  recipients: readonly string[];
}

export const contactNotificationConfig: ContactNotificationConfig = {
  from: 'onboarding@resend.dev',
  recipients: [
    'jolly@kbitassociation.com',
    'le.ntmkh@gmail.com',
  ],
};
