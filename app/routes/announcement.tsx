import { Link } from 'react-router';
import { Title } from '~/components/ui';
import { getAnnouncements, notFound } from '~/content.server';
import { readDocument } from '~/db.server';
import { announcementLink } from '~/links';
import { postedWhen } from '~/weeks';
import type { Route } from './+types/announcement';

export async function loader({ params }: Route.LoaderArgs) {
  const [all, { weekOne }] = await Promise.all([getAnnouncements(), readDocument('settings')]);
  const one = all.find((each) => String(each.id) === params.id) ?? notFound();
  return { ...one, when: postedWhen(one.postOn ?? '', weekOne) };
}

export default function Announcement({ loaderData: one }: Route.ComponentProps) {
  const link = announcementLink(one.link);
  return (
    <div className="max-w-180">
      <Title>{one.title}</Title>
      <Link className="inline-block py-2.5" to="/announcements" viewTransition>
        All announcements
      </Link>
      <h1 className="page-title mt-1 mb-3 wrap-anywhere">{one.title}</h1>
      <p className="mb-8 text-moss">{one.when}, Programming Fundamentals</p>
      <p className="mb-8 text-lg wrap-anywhere whitespace-pre-line">{one.message}</p>
      {link && (
        <Link className="button" to={link.to} viewTransition>
          Open {link.name.toLowerCase()}
        </Link>
      )}
    </div>
  );
}
