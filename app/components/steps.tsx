import { readSteps } from '~/text';
import { Wide } from './ui';

/* Why a solution works: a list, or a table when the lines have columns. */
export function StepsView({ text }: { text: string }) {
  const steps = readSteps(text);
  if (!steps) return null;
  if ('list' in steps) {
    return (
      <ol className="list-decimal pl-5.5">
        {steps.list.map((step, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the list is replaced as a whole
          <li key={i} className="py-1 wrap-anywhere">
            {step}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <Wide label="Steps">
      <table className="table fit">
        <thead>
          <tr>
            {steps.head.map((name, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: columns do not move
              <th key={i} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {steps.rows.map(([first, ...rest], i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the table is replaced as a whole
            <tr key={i}>
              <th scope="row">{first}</th>
              {rest.map((cell, n) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: columns do not move
                <td key={n}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Wide>
  );
}
