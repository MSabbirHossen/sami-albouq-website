import { Title, Wide } from '~/components/ui';
import { currentWeek, getSchedule } from '~/content.server';
import { weekNumbers } from '~/weeks';
import type { Route } from './+types/schedule';

export async function loader() {
  const [rows, week] = await Promise.all([getSchedule(), currentWeek()]);
  return { rows, week };
}

export default function Schedule({ loaderData: { rows, week } }: Route.ComponentProps) {
  return (
    <>
      <Title>Schedule</Title>
      <h1 className="section-title mb-6">Lecture topics and key dates</h1>
      <Wide label="Schedule">
        <table className="table">
          <thead>
            <tr>
              <th className="w-[14%]" scope="col">
                Week
              </th>
              <th className="w-[58%]" scope="col">
                Topic
              </th>
              <th className="w-[28%]" scope="col">
                Due or exam
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const now = week !== null && week >= row.from && week <= row.to;
              return (
                <tr key={row.id} className={now ? 'bg-mist' : undefined}>
                  <th scope="row">
                    {weekNumbers(row)}
                    {now && <span className="block text-moss">This week</span>}
                  </th>
                  <td>{row.topic}</td>
                  <td>{row.due && <span className="tag bg-amber">{row.due}</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Wide>
    </>
  );
}
