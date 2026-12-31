# Plan and decisions

The design proposal is the specification. This page records where the plan was
missing something, or where the design and the plan did not agree, and what was decided.

## Decided

| Gap                                                                                    | Decision                                                                                                                                                              |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The home page opens on "this week", but nothing said how the week is known             | Settings holds the first day of week 1, moved back to its Sunday. Weeks are counted from it in Madinah time. Until it is set, the home page opens on the first topic. |
| The week buttons on the admin overview                                                 | They move that same first day by seven days, so there is one source of truth.                                                                                         |
| The schedule should update the weeks beside each chapter, but its topics are free text | A topic that matches a chapter title is linked to that chapter. Renaming a chapter renames it in the schedule.                                                        |
| Changing the order of chapters                                                         | Files and practice stay with their chapter. The weeks stay in place, so the schedule keeps its dates.                                                                 |
| The practice editor has "one step per line", but every published question has a table  | A line may use `\|` between columns. Then the first line is the heading and the preview shows a table.                                                                |
| Writing a question did not ask where it belongs                                        | The editor asks for the practice set, or creates one.                                                                                                                 |
| Scheduled announcements                                                                | Stored with a date, and shown once that day comes. There is no timer that can fail.                                                                                   |
| "The link stays the same" when a file is replaced                                      | Students open `/files/<id>`. The file behind it can change. The old one waits in Deleted items.                                                                       |
| Files are on Dropbox today                                                             | They keep working through `/files/<id>`. Replacing one in the admin panel moves it to our own storage.                                                                |
| Deleted items last 30 days                                                             | They stop being listed after 30 days, and are erased the next time an admin page opens.                                                                               |
| There was no way to create the first admin password                                    | The admin email is a setting of the server. "Forgot your password?" sends it a link, also the first time.                                                             |
| Changing the password while signed in                                                  | Also asks for the current password, so an open computer is not enough.                                                                                                |
| The samples in the design (announcements, deleted items)                               | Not copied. They were examples, not facts.                                                                                                                            |
| React Aria was planned for dialogs and menus                                           | The browser's own `dialog`, `details` and form fields already do what this design needs, so there is less to load and to update.                                      |

## Waiting for Dr. Albouq

- Hosting and address. Everything runs and is tested on Cloudflare's local simulation. Nothing is deployed.
- The service that sends the password email. It depends on the address.
- Course code: CCS 3230 or CCS 3271. The panel starts with CCS 3271, and students do not see it.
- Email: `salbouq@` or `salbouq1@`. The site starts with `salbouq@`.
- Chapter 3 practice: scenarios 2 to 5.
- Whether 25 MB and 30 days are right.

## Later

- Course content for a second course. The panel edits Programming Fundamentals. Other courses can have a name and a "not open yet" page.
- An Arabic version.
