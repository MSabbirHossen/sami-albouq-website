import { index, layout, prefix, type RouteConfig, route } from '@react-router/dev/routes';

/* Pages that are not built yet share one file. Their titles are in page-titles.ts.
   When a page is built, give it its own file here and remove its title there. */
const soon = (path: string, id: string) => route(path, 'routes/coming.tsx', { id });

export default [
  layout('routes/student-layout.tsx', [
    index('routes/home.tsx'),
    route('courses', 'routes/courses.tsx'),
    route('courses/programming', 'routes/course-layout.tsx', [
      index('routes/materials.tsx'),
      route('schedule', 'routes/schedule.tsx'),
      route('practice', 'routes/practice.tsx'),
      route('practice/:set', 'routes/practice-set.tsx'),
      route('submitting-labs', 'routes/submitting-labs.tsx'),
      route('lab-evaluation', 'routes/lab-evaluation.tsx'),
      route('project', 'routes/project.tsx'),
      route('syllabus', 'routes/syllabus.tsx'),
      route('chapters/:number', 'routes/chapter.tsx'),
    ]),
    route('courses/:course', 'routes/closed-course.tsx'),
    route('graduation/:project', 'routes/graduation.tsx'),
    route('announcements', 'routes/announcements.tsx'),
    route('announcements/:id', 'routes/announcement.tsx'),
    route('about', 'routes/about.tsx'),
    route('contact', 'routes/contact.tsx'),
    route('search', 'routes/search.tsx'),
  ]),

  route('files/missing', 'routes/file-missing.tsx'),
  route('files/:id', 'routes/file.ts'),

  ...prefix('admin', [
    layout('routes/auth-layout.tsx', [
      soon('login', 'admin-login'),
      soon('reset', 'admin-reset'),
      soon('new-password', 'admin-new-password'),
      soon('signed-out', 'admin-signed-out'),
    ]),
    layout('routes/admin-layout.tsx', [
      index('routes/coming.tsx', { id: 'admin' }),
      soon('courses', 'admin-courses'),
      soon('courses/programming', 'admin-course'),
      soon('content', 'admin-content'),
      soon('content/upload', 'admin-upload'),
      soon('chapters', 'admin-chapters'),
      soon('schedule', 'admin-schedule'),
      soon('practice', 'admin-practice'),
      soon('evaluation', 'admin-evaluation'),
      soon('project', 'admin-project'),
      soon('syllabus', 'admin-syllabus'),
      soon('graduation', 'admin-graduation'),
      soon('announcements', 'admin-announcements'),
      soon('about', 'admin-about'),
      soon('files', 'admin-files'),
      soon('trash', 'admin-trash'),
      soon('settings', 'admin-settings'),
    ]),
  ]),

  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
