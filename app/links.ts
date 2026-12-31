/* Pages an announcement can point to. */
export const announcementLinks = [
  { id: 'schedule', name: 'Schedule', to: '/courses/programming/schedule' },
  { id: 'submitting-labs', name: 'Submitting labs', to: '/courses/programming/submitting-labs' },
  { id: 'materials', name: 'Course materials', to: '/courses/programming' },
];

export const announcementLink = (id: string) => announcementLinks.find((link) => link.id === id);
