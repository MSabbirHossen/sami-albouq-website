
export const page = 'mx-auto max-w-page px-6 pt-12 pb-20';

export function Title({ children }: { children: string }) {
  return <title>{`${children} | Dr. Sami Albouq`}</title>;
}
