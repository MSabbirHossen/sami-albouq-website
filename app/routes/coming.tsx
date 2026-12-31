import { useMatches } from 'react-router';
import { ComingPage } from '~/components/coming-page';
import { pageTitles } from '~/page-titles';

export default function Coming() {
  const id = useMatches().at(-1)?.id ?? '';
  return <ComingPage title={pageTitles[id] ?? id} />;
}
