/* The service that sends email is not chosen yet: it depends on the final address.
   On the development server the link is printed in the terminal instead,
   and on a Vercel preview in its log, which only the owner of the project can read. */
export async function sendResetLink(link: string) {
  if (import.meta.env.DEV || process.env.VERCEL_ENV === 'preview') {
    console.info(`\n  Link to choose a new admin password:\n  ${link}\n`);
    return;
  }
  console.error('A password link was asked for, but no email service is set up.');
}
