import { data } from 'react-router';
import { ComingPage } from '~/components/coming-page';
import { practiceSets } from '~/content/programming';
import type { Route } from './+types/practice-set';

export function loader({ params }: Route.LoaderArgs) {
  if (!Object.hasOwn(practiceSets, params.set)) throw data(null, { status: 404 });
  return { title: practiceSets[params.set] };
}

export default function PracticeSet({ loaderData }: Route.ComponentProps) {
  return <ComingPage title={loaderData.title} />;
}
