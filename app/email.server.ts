/* The service that sends email is not chosen yet: it depends on the final address.
   On the development server the link is printed in the terminal instead. */
export async function sendResetLink(link: string) {
  if (import.meta.env.DEV) {
    console.info(`\n  Link to choose a new admin password:\n  ${link}\n`);
    return;
  }
  console.error('A password link was asked for, but no email service is set up.');
}
