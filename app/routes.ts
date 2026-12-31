import { index, layout, prefix, type RouteConfig, route } from '@react-router/dev/routes';

/* Pages that are not built yet share one file. Their titles are in page-titles.ts.
   When a page is built, give it its own file here and remove its title there. */
const soon = (path: string, id: string) => route(path, 'routes/coming.tsx', { id });

export default [
  layout('routes/student-layout.tsx', [
    index('routes/coming.tsx', { id: 'home' }),
    soon('courses', 'courses'),
    soon('courses/web', 'course-web'),
    route('courses/programming', 'routes/course-layout.tsx', [
      index('routes/coming.tsx', { id: 'materials' }),
      soon('schedule', 'schedule'),
      soon('practice', 'practice'),
      route('practice/:set', 'routes/practice-set.tsx'),
      soon('submitting-labs', 'submitting-labs'),
      soon('lab-evaluation', 'lab-evaluation'),
      soon('project', 'project'),
      soon('syllabus', 'syllabus'),
      route('chapters/:number', 'routes/chapter.tsx'),
    ]),
    soon('graduation/1', 'graduation-1'),
    soon('graduation/2', 'graduation-2'),
    soon('announcements', 'announcements'),
    soon('about', 'about'),
    soon('contact', 'contact'),
    soon('search', 'search'),
  ]),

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
