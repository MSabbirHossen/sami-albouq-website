import { ClosedCourse } from '~/components/closed-course';
import { getCourse, listCourses } from '~/content.server';
import type { Route } from './+types/closed-course';

export async function loader({ params }: Route.LoaderArgs) {
  const { name } = await getCourse(params.course);
  const open = (await listCourses()).find((one) => one.status === 'open');
  return { name, open: open?.name };
}

export default function OtherCourse({ loaderData }: Route.ComponentProps) {
  return <ClosedCourse {...loaderData} />;
}
