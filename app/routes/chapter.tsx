import { data } from 'react-router';
import { ComingPage } from '~/components/coming-page';
import { chapters } from '~/content/programming';
import type { Route } from './+types/chapter';

export function loader({ params }: Route.LoaderArgs) {
  const title = /^[1-9]\d*$/.test(params.number) ? chapters[Number(params.number) - 1] : undefined;
  if (!title) throw data(null, { status: 404 });
  return { title: `${params.number}. ${title}` };
}

export default function Chapter({ loaderData }: Route.ComponentProps) {
  return <ComingPage title={loaderData.title} />;
}
