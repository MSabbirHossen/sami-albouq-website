import { index, layout, prefix, type RouteConfig, route } from '@react-router/dev/routes';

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
      route('login', 'routes/admin/login.tsx'),
      route('reset', 'routes/admin/reset.tsx'),
      route('new-password', 'routes/admin/new-password.tsx'),
      route('signed-out', 'routes/admin/signed-out.tsx'),
    ]),
    route('sign-out', 'routes/admin/sign-out.ts'),
    layout('routes/admin-layout.tsx', [
      index('routes/admin/overview.tsx'),
      route('courses', 'routes/admin/courses.tsx'),
      route('courses/:id', 'routes/admin/course.tsx'),
      route('content', 'routes/admin/content.tsx'),
      route('content/upload', 'routes/admin/upload.tsx'),
      route('content/upload-file', 'routes/admin/upload-file.ts'),
      route('chapters', 'routes/admin/chapters.tsx'),
      route('schedule', 'routes/admin/schedule.tsx'),
      route('practice', 'routes/admin/practice.tsx'),
      route('practice/:id', 'routes/admin/question.tsx'),
      route('evaluation', 'routes/admin/evaluation.tsx'),
      route('project', 'routes/admin/project.tsx'),
      route('syllabus', 'routes/admin/syllabus.tsx'),
      route('graduation', 'routes/admin/graduation.tsx'),
      route('announcements', 'routes/admin/announcements.tsx'),
      route('announcements/:id', 'routes/admin/announcement.tsx'),
      route('about', 'routes/admin/about.tsx'),
      route('files', 'routes/admin/files.tsx'),
      route('trash', 'routes/admin/trash.tsx'),
      route('settings', 'routes/admin/settings.tsx'),
    ]),
  ]),

  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
